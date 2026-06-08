import React, { useEffect } from "react";
import CustomizedInput from "../components/shared/CustomizedInput";
import { Box, Button, Typography } from "@mui/material";
import { IoIosLogIn } from "react-icons/io";
import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";
import { useAuth } from "../context/useAuth";
import GradientButton from "../components/custom_button/GradientButton";

const Signup = () => {
  const navigate = useNavigate();
  const auth = useAuth();
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    try {
      toast.loading("Signing Up", { id: "signup" });
      await auth?.signup(name, email, password);
      toast.success("Signed Up Successfully", { id: "signup" });
    } catch (error) {
      console.log(error);
      toast.error("Signing Up Failed", { id: "signup" });
    }
  };

  useEffect(() => {
    const verifyUserNavigateToChat = async () => {
      if (auth?.user) {
        return navigate("/chat");
      }
    };
    verifyUserNavigateToChat();
  }, [auth?.user, navigate]);
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        flex: 1,
      }}
    >
      <Box
        sx={{
          p: 8,
          mt: 0,
          display: { xs: "none", sm: "none", md: "flex" },
        }}
      >
        <img src="airobot.png" alt="Robot" style={{ width: "400px" }} />
      </Box>
      <Box
        sx={{
          display: "flex",
          flex: { xs: 1, md: 0.5 },
          justifyContent: "center",
          alignItems: "center",
          p: 2,
          ml: "auto",
          mt: 16,
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            margin: "auto",
            padding: "30px",
            boxShadow: "10px 10px 20px #000",
            borderRadius: "10px",
            border: "none",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Typography
              variant="h4"
              sx={{ textAlign: "center", p: 2, fontWeight: 600 }}
            >
              Sign Up
            </Typography>

            <CustomizedInput type="text" name="name" label="Name" />
            <CustomizedInput type="email" name="email" label="Email" />
            <CustomizedInput
              type="password"
              name="password"
              label="Password"
              autoComplete="new-password"
            />
            <GradientButton
              type="submit"
              sx={{
                mt: 2,
                marginLeft: 0,
                width: "400px",
                borderRadius: 2,

                ":hover": {
                  bgcolor: "#1d446d",
                  color: "white",
                },
              }}
              endIcon={<IoIosLogIn />}
            >
              Sign Up
            </GradientButton>
          </Box>
        </form>
      </Box>
    </Box>
  );
};

export default Signup;
