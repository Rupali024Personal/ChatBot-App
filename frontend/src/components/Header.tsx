import { AppBar, Toolbar } from "@mui/material";
import Logo from "./shared/Logo";

import NavigationLink from "./shared/NavigationLink";
import { useAuth } from "../context/useAuth";

const Header = () => {
  const auth = useAuth();
  return (
    <AppBar
      sx={{ bgcolor: "transparent", position: "static", boxShadow: "none" }}
    >
      <Toolbar sx={{ display: "flex" }}>
        <Logo />
        <div>
          {auth?.isLoggedIn ? (
            <>
              <NavigationLink
                bg="#256b87"
                hoverBg="#22b8b6"
                to="/chat"
                text="Go To Chat"
                textColor="white"
              />
              <NavigationLink
                bg="#51538f"
                hoverBg="#bee9e9"
                textColor="white"
                to="/"
                text="logout"
                onClick={auth.logout}
              />
            </>
          ) : (
            <>
              <NavigationLink
                bg="#256b87"
                hoverBg="#22b8b6"
                to="/login"
                text="Login"
                textColor="white"
              />
              <NavigationLink
                bg="#51538f"
                hoverBg="#bee9e9"
                textColor="white"
                to="/signup"
                text="Signup"
              />
            </>
          )}
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
