import { FiPhone, FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { email, GmailIcon } from "./Links";
import ContactForm from "./ContactForm";

export default function Contact({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  const FormHeading = standalone ? "h2" : "h3";
  const key =
    process.env.WEB3FORMS_ACCESS_KEY?.trim() ||
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  return (
    <section className="section wrap split" id="contact" aria-labelledby="contact-title">
      <div className="contact-details">
        <div className="eyebrow">Contact</div>
        <Heading id="contact-title">Let’s talk</Heading>
        <p>
          Have a project in mind or a question about my work? Send me a note.
        </p>
        <div className="contact-links">
          <a href={"mailto:" + email}>
            <span className="contact-icon"><GmailIcon /></span>
            <span><small>Email</small>{email}</span>
            <FiArrowUpRight aria-hidden="true" />
          </a>
          <a href="tel:+8801852249441">
            <span className="contact-icon"><FiPhone aria-hidden="true" /></span>
            <span><small>Phone</small>+880 1852 249441</span>
            <FiArrowUpRight aria-hidden="true" />
          </a>
          <a href="https://wa.me/8801852249441">
            <span className="contact-icon"><FaWhatsapp aria-hidden="true" color="#25d366" /></span>
            <span><small>WhatsApp</small>Start a chat</span>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="contact-message">
        <FormHeading>Send a message</FormHeading>
        <ContactForm
          configured={Boolean(key && key !== "YOUR_WEB3FORMS_KEY")}
          email={email}
        />
      </div>
    </section>
  );
}
