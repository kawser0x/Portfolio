import { FiPhone, FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { email, GmailIcon } from "./Links";
import ContactForm from "./ContactForm";

export default function Contact({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  const key =
    process.env.WEB3FORMS_ACCESS_KEY?.trim() ||
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
  return (
    <section className="section wrap split" id="contact">
      <div>
        <div className="eyebrow">Contact</div>
        <Heading>Let’s talk</Heading>
        <p>
          Have a project in mind or a question about my work? Send me a note.
        </p>
        <div className="contact-links">
          <a href={"mailto:" + email}>
            <GmailIcon />
            {email}
          </a>
          <a href="tel:+8801852249441">
            <FiPhone />
            +880 1852 249441
          </a>
          <a href="https://wa.me/8801852249441">
            <FaWhatsapp aria-hidden="true" color="#25d366" />
            WhatsApp <FiArrowUpRight />
          </a>
        </div>
      </div>
      <ContactForm
        configured={Boolean(key && key !== "YOUR_WEB3FORMS_KEY")}
        email={email}
      />
    </section>
  );
}
