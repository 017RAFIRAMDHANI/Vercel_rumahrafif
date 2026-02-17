import React from "react";
import "../styles/Contact.css";
import parse from "html-react-parser";

function Contact(props) {
  return (
    <div id="contact">
      <div className="wrapper">
        <div className="footer">
          {props.contactSection.map((item, index) => {
            return (
              <div class="footer-section" key={index}>
               {parse(item.content)}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Contact;
