import Image from "next/image";
import Link from "next/link";
import { FiArrowDownRight, FiDownload, FiMapPin } from "react-icons/fi";
import { Socials, resume } from "./Links";
import portrait from "../../public/kawserbanner.jpg";

export default function Hero({ standalone = false }) {
  return (
    <section className="hero">
      <div className="wrap intro">
        <div className="bio">
          <div className="eyebrow">Hello, I’m</div>
          <h1>
            Kawser Ahamad<span>.</span>
          </h1>
          <h2>Full-Stack Developer</h2>
          <p>
            I build web applications with React, Next.js, Node.js and MongoDB. I
            study software engineering and solve competitive programming
            problems in C++.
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
