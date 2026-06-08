import { Button, type ButtonProps } from "@mui/material";
import "./GradientButton.css";

interface GradientButtonProps extends ButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}

/**
 * GradientButton
 * Uses MUI ButtonBase for accessibility + ripple, styled with the
 * conic-gradient CSS from Chat.css. The inner .gradient-text span
 * handles the animated colour on hover.
 */
const GradientButton = ({
  onClick,
  children,
  disabled,
  sx,
  ...buttonProps
}: GradientButtonProps) => {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      disableRipple // ripple sits behind ::after bg so we hide it
      className="gradient-button"
      {...buttonProps}
      sx={{
        // Let the CSS class fully own sizing/shape; MUI just provides the node
        mx: 4,
        alignItems: "center",
        justifyContent: "center",
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
        ...sx,
      }}
    >
      <span style={{ color: "white" }}>{children}</span>
    </Button>
  );
};

export default GradientButton;
