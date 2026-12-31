import React, {useContext, useState} from "react";
import "./Contact.scss";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import {contactInfo} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function Contact() {
  const {isDark} = useContext(StyleContext);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = e => {
    e.preventDefault();
    const mailtoLink = `mailto:${contactInfo.email_address}?subject=${encodeURIComponent(
      formData.subject || "Contact depuis YG.dev"
    )}&body=${encodeURIComponent(
      `Nom: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.location.href = mailtoLink;
    setSubmitted(true);
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    marginBottom: "14px",
    borderRadius: "10px",
    border: isDark ? "1px solid #3c425e" : "1px solid #d8dce6",
    background: isDark ? "#1e2233" : "#ffffff",
    color: isDark ? "#ffffff" : "#222222",
    fontSize: "0.95rem",
    boxSizing: "border-box"
  };

  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main contact-margin-top" id="contact">
        <div className="contact-div-main">
          <div className="contact-header">
            <h1 className="heading contact-title">{contactInfo.title}</h1>
            <p
              className={
                isDark
                  ? "dark-mode contact-subtitle"
                  : "subTitle contact-subtitle"
              }
            >
              {contactInfo.subtitle}
            </p>
            <div
              className={
                isDark ? "dark-mode contact-text-div" : "contact-text-div"
              }
            >
              {contactInfo.number && (
                <>
                  <a
                    className="contact-detail"
                    href={"tel:" + contactInfo.number}
                  >
                    {contactInfo.number}
                  </a>
                  <br />
                  <br />
                </>
              )}
              <a
                className="contact-detail-email"
                href={"mailto:" + contactInfo.email_address}
              >
                {contactInfo.email_address}
              </a>
              <br />
              <br />
              <SocialMedia />
            </div>
          </div>
          <div className="contact-image-div" style={{flex: 1, maxWidth: "500px"}}>
            <form
              onSubmit={handleSubmit}
              style={{
                background: isDark ? "#171c28" : "#f8f9fc",
                padding: "24px",
                borderRadius: "16px",
                border: isDark ? "1px solid #2e344e" : "1px solid #e6e8f0",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
              }}
            >
              <input
                type="text"
                name="name"
                placeholder="Votre nom"
                required
                value={formData.name}
                onChange={handleChange}
                style={inputStyle}
              />
              <input
                type="email"
                name="email"
                placeholder="Votre adresse email"
                required
                value={formData.email}
                onChange={handleChange}
                style={inputStyle}
              />
              <input
                type="text"
                name="subject"
                placeholder="Sujet"
                required
                value={formData.subject}
                onChange={handleChange}
                style={inputStyle}
              />
              <textarea
                name="message"
                rows="4"
                placeholder="Votre message..."
                required
                value={formData.message}
                onChange={handleChange}
                style={{...inputStyle, resize: "vertical"}}
              />
              <button
                type="submit"
                className="main-button"
                style={{width: "100%", cursor: "pointer", border: "none"}}
              >
                Envoyer le message
              </button>
              {submitted && (
                <p
                  style={{
                    marginTop: "12px",
                    fontSize: "0.9rem",
                    color: "#8c43ce",
                    textAlign: "center"
                  }}
                >
                  Votre client mail a été ouvert pour finaliser l'envoi.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </Fade>
  );
}
