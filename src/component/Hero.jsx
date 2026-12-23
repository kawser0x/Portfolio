import Image from "next/image";
import Link from "next/link";
import { FiArrowDownRight, FiDownload, FiMapPin } from "react-icons/fi";
import { Socials, resume } from "./Links";
import portrait from "../../public/kawser-headshot.png";

export default function Hero({ standalone = false }) {
  return (
    <section className="hero">
      <div className="wrap intro">
        <div className="bio">
          <div className="eyebrow">Software engineering student</div>
          <h1>
            Kawser Ahamad<span>.</span>
          </h1>
          <h2>Full-Stack Developer</h2>
          <p>
            I build web apps for campus life, from a crisis response network
            to a chat room that runs over local Wi-Fi. I work with React,
            Node.js and Python, and solve algorithm problems in C++.
          </p>
          <div className="row">
            <Link
              href={standalone ? "/projects" : "#projects"}
              className="button"
            >
              View projects <FiArrowDownRight />
            </Link>
            <a
              className="button secondary"
              href={resume}
              target="_blank"
              rel="noreferrer"
            >
              <FiDownload /> Resume
            </a>
          </div>
          <Socials />
        </div>
        <div className="portrait">
          <Image
            src={portrait}
            alt="Kawser Ahamad"
            preload
            sizes="(max-width: 740px) 80vw, 390px"
          />
          <span className="location">
            <FiMapPin /> Sylhet, Bangladesh
          </span>
        </div>
      </div>
    </section>
  );
}
