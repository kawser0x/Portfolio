import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/component/Navbar";
import Footer from "@/component/Footer";
import ScrollReveal from "@/component/ScrollReveal";

const inter = Inter({ subsets: ["latin"] });
const domain =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
    "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL);
export const metadata = {
  metadataBase: new URL(domain || "http://localhost:3000"),
  title: {
    default: "Kawser Ahamad | Full-Stack Developer",
    template: "%s | Kawser Ahamad",
  },
  description:
    "Full-stack developer and software engineering student in Sylhet, Bangladesh. Explore my web applications, architecture decisions and competitive programming work.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const theme = localStorage.getItem("theme");
            if (theme === "light" || theme === "midnight")
              document.documentElement.dataset.theme = theme;
          } catch {}
        ` }} />
      </head>
      <body className={inter.className}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navbar />
        <ScrollReveal>{children}</ScrollReveal>
        <Footer />
      </body>
    </html>
  );
}
