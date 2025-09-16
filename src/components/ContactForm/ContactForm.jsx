import React, { useState } from "react";
import styles from "./ContactForm.module.css";
import Button from "../Button/Button";
import { MdMessage } from "react-icons/md";
import { MdCall } from "react-icons/md";
import { MdMail } from "react-icons/md";
const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");

  const viaCall = () => {
    console.log("via call");
  };
  const viaSupportChat = () => {
    console.log("via support chat");
  };
  const viaEmailForm = () => {
    console.log("via email form");
  };
  const onSubmitRef = (event) => {
    event.preventDefault();
    console.log(event.target[0].value);
    setName(event.target[0].value);
    console.log(event.target[1].value);
    setEmail(event.target[1].value);
    console.log(event.target[2].value);
    setText(event.target[2].value);
  };
  return (
    <section className={`${styles.container}`}>
      <div className={`${styles.contact_form}`}>
        <div className={styles.top_btn}>
          <Button
            onClick={viaSupportChat}
            icon={<MdMessage size={"24px"} />}
            text="VIA SUPPORT CHAT"
          />
          <Button
            onClick={viaCall}
            icon={<MdCall size={"24px"} />}
            text="VIA CALL"
          />
        </div>
        <Button
          onClick={viaEmailForm}
          isEmailBtn={true}
          icon={<MdMail size={"24px"} />}
          text="VIA EMAIL FORM"
        ></Button>
        <form action="" onSubmit={onSubmitRef}>
          <div className={styles.form_control}>
            <label htmlFor="name">Name</label>
            <input type="text" name="name" />
          </div>

          <div className={styles.form_control}>
            <label htmlFor="email">Email</label>
            <input type="email" name="email" />
          </div>

          <div className={styles.form_control}>
            <label htmlFor="textarea">Text</label>
            <textarea type="text" name="textarea" rows={4} />
          </div>
          <div style={{ display: "flex", justifyContent: "end" }}>
            <Button text="Submit" />
          </div>
        </form>
      </div>

      <div className={`${styles.contact_image}`}>
        <img src="/images/service.png" alt="" />
      </div>
    </section>
  );
};

export default ContactForm;
