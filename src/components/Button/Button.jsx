import React from "react";

import styles from "./Button.module.css";
const Button = (props) => {
  const { isEmailBtn, icon, text, onClick } = props; //here, in the props, we can also write '...rest' and can spread it inside of the button as '{...rest}'
  return (
    <button
      onClick={onClick}
      className={
        isEmailBtn ? `${styles.secondary_btn}` : `${styles.primary_btn}`
      }
    >
      {icon}
      {text}
    </button>
  );
};

export default Button;
