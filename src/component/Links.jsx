import { FaGithub, FaLinkedin } from "react-icons/fa";
export const resume =
  "https://drive.google.com/uc?export=download&id=1kgOihl9f-zhSGBW76bB6SsHe_Nrz-Zeq";
export const codeforces = "https://codeforces.com/profile/kawser0x";
export const email = "kawserswe@gmail.com";

function GitHubIcon() {
  return <FaGithub aria-hidden="true" color="var(--text)" />;
}

function LinkedInIcon() {
  return <FaLinkedin aria-hidden="true" className="linkedin-icon" />;
}

function CodeforcesIcon() {
  return (
    <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24">
      <rect y="7.5" width="6" height="13.5" rx="1.5" fill="#f4b41a" />
      <rect x="9" y="3" width="6" height="18" rx="1.5" fill="#1f8acb" />
      <rect x="18" y="10.5" width="6" height="10.5" rx="1.5" fill="#e44234" />
    </svg>
  );
}

export function GmailIcon() {
  return (
    <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 22 22">
      <path fill="#4285f4" d="M0 7v11a1.5 1.5 0 0 0 1.5 1.5H5v-9Z" />
      <path fill="#34a853" d="M22 7v11a1.5 1.5 0 0 1-1.5 1.5H17v-9Z" />
      <path fill="#ea4335" d="M5 4.5 11 9l6-4.5v6L11 15l-6-4.5Z" />
      <path fill="#c5221f" d="M0 7V5a2.25 2.25 0 0 1 3.6-1.8L5 4.25v6.25Z" />
      <path fill="#fbbc04" d="M22 7V5a2.25 2.25 0 0 0-3.6-1.8L17 4.25v6.25Z" />
    </svg>
  );
}

const profiles = [
  ["GitHub", "https://github.com/kawser0x", GitHubIcon],
  ["LinkedIn", "https://www.linkedin.com/in/kawser-ahamad-09k/", LinkedInIcon],
  ["Codeforces", codeforces, CodeforcesIcon],
  ["Email", "mailto:" + email, GmailIcon],
];
export function Socials() {
  return (
    <div className="socials">
      {profiles.map(([label, url, Icon]) => (
        <a key={label} href={url} aria-label={label} title={label}>
          <Icon />
        </a>
      ))}
    </div>
  );
}
