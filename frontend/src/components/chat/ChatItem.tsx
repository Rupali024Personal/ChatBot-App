import { Avatar, Box, IconButton, Typography } from "@mui/material";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { coldarkDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useAuth } from "../../context/useAuth";
import { useState, type JSX } from "react";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";

// import ReactMarkdown from "react-markdown";
// import remarkGfm from "remark-gfm";

//HELPER FUNCTION starts
function extractCodeFromString(message: string) {
  if (message.includes("```")) {
    return message.split("```");
  }
  return null;
}

function isCodeBlock(index: number): boolean {
  return index % 2 === 1;
}

const KNOWN_LANGS = [
  "javascript",
  "typescript",
  "python",
  "java",
  "cpp",
  "csharp",
  "go",
  "rust",
  "bash",
  "shell",
  "html",
  "css",
  "json",
  "yaml",
  "sql",
];

function extractLanguage(block: string): string {
  const firstLine = block.split("\n")[0].trim().toLowerCase();
  return (
    KNOWN_LANGS.find((l) => firstLine === l || firstLine.startsWith(l)) ??
    "javascript"
  );
}

function stripFenceTag(block: string): string {
  return block.replace(/^[a-zA-Z]+\n/, "");
}

//Inline markdown

function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (/^\*\*[^*]+\*\*$/.test(part)) {
      return (
        <Box
          component="span"
          key={i}
          sx={{ fontWeight: 700, color: "#7fffe6" }}
        >
          {part.slice(2, -2)}
        </Box>
      );
    }
    if (/^`[^`]+`$/.test(part)) {
      return (
        <Box
          component="code"
          key={i}
          sx={{
            fontFamily: "monospace",
            fontSize: "0.92em",
            px: "6px",
            py: "2px",
            mx: "2px",
            borderRadius: "6px",
            background: "rgba(0,180,160,0.12)",
            border: "1px solid rgba(0,180,160,0.25)",
            color: "#9af5e0",
          }}
        >
          {part.slice(1, -1)}
        </Box>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function ResponseBlock({ text }: { text: string }) {
  const lines = text.replace(/^\n+|\n+$/g, "").split("\n");
  const nodes: JSX.Element[] = [];
  let listBuffer: string[] = [];
  let orderedBuffer: string[] = [];

  const flushBullets = () => {
    if (listBuffer.length === 0) return;
    nodes.push(
      <Box
        component="ul"
        key={`ul-${nodes.length}`}
        sx={{ pl: 3, my: 1, "& li": { mb: 0.5 } }}
      >
        {listBuffer.map((item, i) => (
          <li key={i}>{renderInline(item)}</li>
        ))}
      </Box>,
    );
    listBuffer = [];
  };

  const flushOrdered = () => {
    if (orderedBuffer.length === 0) return;
    nodes.push(
      <Box
        component="ol"
        key={`ol-${nodes.length}`}
        sx={{ pl: 3, my: 1, "& li": { mb: 0.5 } }}
      >
        {orderedBuffer.map((item, i) => (
          <li key={i}>{renderInline(item)}</li>
        ))}
      </Box>,
    );
    orderedBuffer = [];
  };

  const flushAll = () => {
    flushBullets();
    flushOrdered();
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trimEnd();

    const bullet = line.match(/^\s*[-*+]\s+(.*)$/);
    const ordered = line.match(/^\s*\d+\.\s+(.*)$/);
    const heading = line.match(/^(#{1,3})\s+(.*)$/);

    if (bullet) {
      flushOrdered();
      listBuffer.push(bullet[1]);
      return;
    }
    if (ordered) {
      flushBullets();
      orderedBuffer.push(ordered[1]);
      return;
    }
    flushAll();

    if (heading) {
      const level = heading[1].length;
      const size = level === 1 ? 22 : level === 2 ? 19 : 17;
      nodes.push(
        <Typography
          key={`h-${idx}`}
          sx={{
            fontSize: size,
            fontWeight: 700,
            mt: 1.5,
            mb: 0.75,
            color: "#bdfff0",
            letterSpacing: 0.2,
          }}
        >
          {renderInline(heading[2])}
        </Typography>,
      );
      return;
    }

    if (line.trim() === "") {
      nodes.push(<Box key={`sp-${idx}`} sx={{ height: 8 }} />);
      return;
    }

    nodes.push(
      <Typography
        key={`p-${idx}`}
        sx={{
          fontSize: 16,
          lineHeight: 1.75,
          my: 0.5,
          color: "inherit",
          fontFamily: "Work Sans, sans-serif",
        }}
      >
        {renderInline(line)}
      </Typography>,
    );
  });

  flushAll();
  return <>{nodes}</>;
}

function MessageContent({ content }: { content: string }) {
  const messageBlocks = extractCodeFromString(content);

  if (!messageBlocks) {
    return <ResponseBlock text={content} />;
  }

  return (
    <>
      {messageBlocks.map((block, i) => {
        if (!block.trim()) return null;

        if (isCodeBlock(i)) {
          return (
            <Box key={i} sx={styles.codeWrapper}>
              <SyntaxHighlighter
                language={extractLanguage(block)}
                style={coldarkDark}
                customStyle={styles.syntaxHighlighter}
              >
                {stripFenceTag(block)}
              </SyntaxHighlighter>
            </Box>
          );
        }

        return <ResponseBlock key={i} text={block} />;
      })}
    </>
  );
}

//HELPER FUNCTION ends

const ChatItem = ({
  content,
  role,
}: {
  content: string;
  role: "user" | "assistant";
}) => {
  const auth = useAuth();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      console.error(err);
    }
  };

  if (role === "assistant") {
    return (
      <Box sx={{ ...styles.assistantBubble, position: "relative" }}>
        <Avatar sx={{ ml: "0" }}>
          <img src="openai.png" alt="openai" width={"30px"} />
        </Avatar>
        <Box
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
          }}
        >
          <IconButton
            size="small"
            onClick={handleCopy}
            sx={{
              color: "#7fffe6",
              bgcolor: "rgba(255,255,255,0.05)",
              "&:hover": {
                bgcolor: "rgba(255,255,255,0.1)",
              },
            }}
          >
            {copied ? (
              <CheckIcon fontSize="small" />
            ) : (
              <ContentCopyIcon fontSize="small" />
            )}
          </IconButton>
        </Box>
        <Box sx={styles.bubbleContent}>
          <MessageContent content={content} />
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={styles.userBubble}>
      <Avatar sx={styles.userAvatar}>
        {auth?.user?.name[0]}
        {auth?.user?.name.split(" ")[1]?.[0]}
      </Avatar>
      <Box sx={styles.bubbleContent}>
        <MessageContent content={content} />
      </Box>
    </Box>
  );
};

const styles = {
  assistantBubble: {
    display: "flex",
    gap: 1.5,
    p: "16px 18px",
    my: 1,
    mr: 2,
    borderRadius: "18px",

    background:
      "linear-gradient(135deg, rgba(10,38,50,0.95) 0%, rgba(6,22,32,0.95) 100%)",
    // border: "1px solid rgba(0,180,160,0.22)",
    border: "1px solid #1ec6b6",
    boxShadow:
      "0 8px 28px rgba(0,77,86,0.35), inset 0 1px 0 rgba(255,255,255,0.04)",
    backdropFilter: "blur(6px)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    "&:hover": {
      boxShadow:
        "0 12px 36px rgba(0,200,180,0.18), inset 0 1px 0 rgba(255,255,255,0.06)",
    },
  },
  userBubble: {
    display: "flex",
    gap: 1.5,
    p: "16px 18px",
    my: 1,
    mr: 2,
    borderRadius: "18px",
    background:
      "linear-gradient(135deg, rgba(0,56,72,0.95) 0%, rgba(0,32,42,0.95) 100%)",
    border: "1px solid rgba(0,200,180,0.28)",

    boxShadow:
      "0 8px 28px rgba(0,120,130,0.3), inset 0 1px 0 rgba(255,255,255,0.05)",
    backdropFilter: "blur(6px)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    "&:hover": {
      boxShadow:
        "0 12px 36px rgba(0,200,180,0.22), inset 0 1px 0 rgba(255,255,255,0.06)",
    },
  },
  assistantAvatar: {
    flexShrink: 0,
    width: 40,
    height: 40,
    background: "linear-gradient(135deg, #0a2a30 0%, #053038 100%)",
    border: "2px solid rgba(0,200,180,0.45)",
    boxShadow: "0 4px 14px rgba(0,200,180,0.25)",
  },
  userAvatar: {
    flexShrink: 0,
    width: 40,
    height: 40,
    background: "linear-gradient(135deg, #003844 0%, #001820 100%)",
    color: "white",
    fontWeight: 700,
    fontSize: 14,
    border: "2px solid rgba(0,200,180,0.4)",
    boxShadow: "0 4px 14px rgba(0,200,180,0.2)",
  },
  bubbleContent: {
    flex: 1,
    minWidth: 0,
    overflowX: "auto",
    color: "#e0f7f2",
  },
  codeWrapper: {
    my: 1.5,
    borderRadius: "12px",
    overflow: "hidden",
    border: "1px solid rgba(0,180,160,0.2)",
    boxShadow: "inset 0 1px 8px rgba(0,0,0,0.55), 0 4px 18px rgba(0,0,0,0.35)",
  },
  syntaxHighlighter: {
    margin: 0,
    borderRadius: 12,
    fontSize: 14,
    lineHeight: "1.6",
    background: "#060e17",
    padding: "16px",
  },
};

export default ChatItem;
