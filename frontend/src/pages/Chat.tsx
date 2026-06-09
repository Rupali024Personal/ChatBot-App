import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Box, Avatar, Typography, IconButton } from "@mui/material";

import ChatItem from "../components/chat/ChatItem";
import { IoMdSend } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import {
  deleteUserChats,
  getUserChats,
  sendChatRequest,
} from "../helpers/api-communicator";
import toast from "react-hot-toast";
import { useAuth } from "../context/useAuth";
import "../components/chat/Chat.css";
import "../components/chat/Chat.css";
import GradientButton from "../components/custom_button/GradientButton";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const Chat = () => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const auth = useAuth();
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const content = inputRef.current?.value as string;

    if (!content || loading) return;
    if (inputRef && inputRef.current) {
      inputRef.current.value = "";
    }
    const newMessage: Message = { role: "user", content };
    setChatMessages((prev) => [...prev, newMessage]);

    try {
      setLoading(true);
      const chatData = await sendChatRequest(content);
      setChatMessages([...chatData.chats]);
    } catch (error) {
      console.error(error);
      toast.error("Failed to get response");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteChats = async () => {
    try {
      toast.loading("Deleting Chats", { id: "deletechats" });
      await deleteUserChats();
      setChatMessages([]);
      toast.success("Deleted Chats Successfully", { id: "deletechats" });
    } catch (error) {
      console.log(error);
      toast.error("Deleting chats failed", { id: "deletechats" });
    }
  };

  useLayoutEffect(() => {
    if (auth?.isLoggedIn && auth.user) {
      toast.loading("Loading Chats", { id: "loadchats" });
      getUserChats()
        .then((data) => {
          setChatMessages([...data.chats]);
          toast.success("Successfully loaded chats", { id: "loadchats" });
        })
        .catch((err) => {
          console.log(err);
          toast.error("Loading Failed", { id: "loadchats" });
        });
    }
  }, [auth]);

  useEffect(() => {
    const checkAuth = async () => {
      if (!auth?.user) {
        return navigate("/login");
      }
    };
    checkAuth();
  }, [auth?.user, navigate]);

  return (
    <Box
      sx={{
        display: "flex",
        flex: 1,
        width: "100%",
        height: "100%",
        mt: 3,
        gap: "1px",
        overflow: "hidden",
      }}
    >
      {/* SideBar*/}
      <Box
        sx={{
          display: { md: "flex", xs: "none", sm: "none" },
          flex: 0.2,
          flexDirection: "column",
        }}
      >
        <div
          className="sidebar-card"
          style={{
            margin: "0 8px 0 4px",
            width: "40vh",
            height: "60vh",
          }}
        >
          <div className="sidebar-content">
            <Avatar className="sidebar-avatar">
              {auth?.user?.name[0]}
              {auth?.user?.name.split(" ")[1][0]}
            </Avatar>

            <Typography className="sidebar-label">
              You are talking to a ChatBOT
            </Typography>

            <hr className="sidebar-divider" />

            <Typography className="sidebar-hint">
              You can ask questions related to Knowledge, Business, Advice,
              Education, and more. Avoid sharing personal information.
            </Typography>

            <GradientButton
              onClick={handleDeleteChats}
              sx={{
                borderRadius: 8,
                marginTop: 8,
                "&:hover": {
                  bgcolor: "rgb(104, 24, 24)",
                },
              }}
            >
              Clear Conversation
            </GradientButton>
          </div>
        </div>
      </Box>

      {/* Chat section*/}
      <Box
        sx={{
          display: "flex",
          flex: { md: 0.8, xs: 1, sm: 1 },
          flexDirection: "column",
          px: 1,
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div className="chat-header-row">
          <div className="chat-header-line" />
          <Typography className="chat-header-title">
            Model — <span className="chat-header-accent">Gemini 2.5 Flash</span>
          </Typography>
          <div className="chat-header-line" />
        </div>

        {loading && (
          <Box className="chat-loader-overlay">
            <div className="loader">
              <div className="bar1"></div>
              <div className="bar2"></div>
              <div className="bar3"></div>
              <div className="bar4"></div>
              <div className="bar5"></div>
              <div className="bar6"></div>
              <div className="bar7"></div>
              <div className="bar8"></div>
              <div className="bar9"></div>
              <div className="bar10"></div>
              <div className="bar11"></div>
              <div className="bar12"></div>
            </div>

            <Typography className="chat-loader-text">Thinking...</Typography>
          </Box>
        )}
        {/* Messages — vertical scroll only */}
        <Box
          sx={{
            width: "100%",
            height: "60vh",
            borderRadius: 3,
            mx: "auto",
            display: "flex",
            flexDirection: "column",
            position: "relative",
            overflowX: "hidden",
            overflowY: "auto",
            scrollBehavior: "smooth",
            scrollbarColor: "#1ec6b6",
            scrollbarWidth: "thin",
          }}
        >
          {chatMessages.map((chat, index) => (
            <ChatItem content={chat.content} role={chat.role} key={index} />
          ))}
        </Box>

        {/* Input bar */}
        <Box className="chat-input-bar">
          <textarea
            disabled={loading}
            ref={inputRef}
            placeholder={loading ? "Generating response..." : "Ask anything…"}
            className="chat-input"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit();
              }
            }}
          />
          <IconButton
            disabled={loading}
            onClick={handleSubmit}
            sx={{
              color: "white",
              mx: 0.5,
              bgcolor: "rgba(0,150,136,0.2)",
              opacity: loading ? 0.5 : 1,
              "&:hover": { bgcolor: "rgba(0,150,136,0.45)" },
              borderRadius: "10px",
              p: "10px",
            }}
          >
            <IoMdSend size={20} />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
};

export default Chat;
