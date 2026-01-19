import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaPhoneAlt,
} from "react-icons/fa";

import emailjs from "@emailjs/browser";
import { useRef } from "react";

function ContactForm() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_1219SA",     // 🔴 replace
        "template_o2o1zwm",    // 🔴 replace
        form.current,
        "jhNxI9-SX5SBPRZ0H"      // 🔴 replace
      )
      .then(
        () => {
          alert("Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          alert("Failed to send message");
          console.error(error);
        }
      );
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* LEFT INFO */}
        <div className="contact-info-box">
          <h2>Contact Information</h2>

          <div className="contact-item">
            <div className="contact-icon"><FaEnvelope /></div>
            <div>
              <h4>Email</h4>
              <p>sasidharreddy1219@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon"><FaPhoneAlt /></div>
            <div>
              <h4>Phone</h4>
              <p>+91 8555910817</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon"><FaMapMarkerAlt /></div>
            <div>
              <h4>Location</h4>
              <p>IIIT Vadodara, Gujarat, India</p>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="contact-form-box">
          <form ref={form} onSubmit={sendEmail}>
            <label>Name</label>
            <input type="text" name="name" required />

            <label>Email</label>
            <input type="email" name="email" required />

            <label>Subject</label>
            <input type="text" name="subject" required />

            <label>Message</label>
            <textarea name="message" required />

            <button type="submit">
              <FaPaperPlane /> Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}

export default ContactForm;
