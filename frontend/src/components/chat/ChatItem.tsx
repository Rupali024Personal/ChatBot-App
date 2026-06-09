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
        <span key={i} className="inline-bold">
          {part.slice(2, -2)}
        </span>
      );
    }
    if (/^`[^`]+`$/.test(part)) {
      return (
        <code key={i} className="inline-code">
          {part.slice(1, -1)}
        </code>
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
      <ul key={`ul-${nodes.length}`} className="response-list">
        {listBuffer.map((item, i) => (
          <li key={i}>{renderInline(item)}</li>
        ))}
      </ul>,
    );
    listBuffer = [];
  };

  const flushOrdered = () => {
    if (orderedBuffer.length === 0) return;
    nodes.push(
      <ol key={`ol-${nodes.length}`} className="response-list">
        {orderedBuffer.map((item, i) => (
          <li key={i}>{renderInline(item)}</li>
        ))}
      </ol>,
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
          className="response-heading"
          sx={{
            fontSize: size,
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
      <Typography key={`p-${idx}`} className="response-text">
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
            <Box key={i} className="code-wrapper">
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
      <Box className="assistant-bubble">
        <Avatar sx={{ ml: "0" }}>
          <img src="openai.png" alt="openai" width={"30px"} />
        </Avatar>
        <Box className="copy-button-container">
          <IconButton size="small" onClick={handleCopy} className="copy-button">
            {copied ? (
              <CheckIcon fontSize="small" />
            ) : (
              <ContentCopyIcon fontSize="small" />
            )}
          </IconButton>
        </Box>
        <Box className="bubble-content">
          <MessageContent content={content} />
        </Box>
      </Box>
    );
  }

  return (
    <Box className="user-bubble">
      <Avatar className="user-avatar">
        {auth?.user?.name[0]}
        {auth?.user?.name.split(" ")[1]?.[0]}
      </Avatar>
      <Box className="bubble-content">
        <MessageContent content={content} />
      </Box>
    </Box>
  );
};

const styles = {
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
