"use client";

import Image from "next/image";
import { useState } from "react";
import { FiWifi, FiWifiOff, FiSend } from "react-icons/fi";

export function ProjectGallery({ slides }) {
  const [index, setIndex] = useState(0);
  const [file, title, caption] = slides[index];
  return (
    <figure className="project-gallery">
      <div className="gallery-controls" role="group" aria-label="EventSphere screenshots">
        {slides.map(([src, label], i) => (
          <button key={src} aria-pressed={i === index} onClick={() => setIndex(i)}>
            {label}
          </button>
        ))}
      </div>
      <a href={"/" + file} target="_blank" rel="noreferrer" aria-label={"Open full screenshot of " + title}>
        <Image src={"/" + file} alt={"EventSphere · " + title} fill sizes="(max-width: 900px) 91vw, 820px" />
      </a>
      <figcaption aria-live="polite">{caption}</figcaption>
    </figure>
  );
}

const conversation = [
  "Is the study group meeting today?",
  "Yes, in the library at 4.",
  "I’ll bring my networking notes.",
];

export function ChatDemo() {
  const [sent, setSent] = useState(1);
  const [received, setReceived] = useState(1);
  const [online, setOnline] = useState(true);
  function send() {
    if (sent === conversation.length) {
      setSent(1);
      setReceived(1);
      setOnline(true);
      return;
    }
    setSent(sent + 1);
    if (online) setReceived(sent + 1);
  }
  return (
    <section className="chat-demo" aria-label="CampusChat simulation">
      <div className="eyebrow">Interactive model</div>
      <strong>What happens when a phone goes offline?</strong>
      <p>Disconnect the phone, send a sample message, then reconnect. This simulation runs in your browser and uses no network.</p>
      <div className="devices">
        {["Laptop", "Phone"].map((device, i) => (
          <div key={device}>
            <strong>{device} {i && !online ? <FiWifiOff /> : <FiWifi />}</strong>
            {conversation.slice(0, i ? received : sent).map((line) => (
              <div className="bubble" key={line}>{line}</div>
            ))}
          </div>
        ))}
      </div>
      <div className="row">
        <button className="button secondary" onClick={() => {
          if (!online) setReceived(sent);
          setOnline(!online);
        }}>{online ? "Disconnect phone" : "Reconnect phone"}</button>
        <button className="button" onClick={send}>
          {sent < conversation.length ? "Send sample" : "Restart demo"} <FiSend />
        </button>
      </div>
      <small role="status">
        {online ? "Phone connected" : "Phone offline"} · {received} of {sent} messages on the phone
      </small>
    </section>
  );
}
