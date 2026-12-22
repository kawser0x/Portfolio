import { FiArrowUp } from "react-icons/fi";
import { Socials } from "./Links";
export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} Kawser Ahamad</span>
        <Socials />
        <a href="#main">
          Back to top <FiArrowUp />
        </a>
      </div>
    </footer>
  );
}
