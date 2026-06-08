import { useState } from "react";
import { Link } from "react-router-dom";

type Props = {
  to: string;
  bg: string;
  hoverBg: string;
  text: string;
  textColor: string;
  onClick?: () => Promise<void>;
};

const NavigationLink = (props: Props) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <Link
      className="nav-link "
      onClick={props.onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      to={props.to}
      style={{
        background: isHovered ? props.hoverBg : props.bg,
        color: isHovered ? "black" : props.textColor,
      }}
    >
      {props.text}
    </Link>
  );
};

export default NavigationLink;
