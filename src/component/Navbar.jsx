"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { FiArrowUpRight, FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";

function subscribe(update) {
  window.addEventListener("themechange", update);
  window.addEventListener("storage", update);
  return () => {
    window.removeEventListener("themechange", update);
    window.removeEventListener("storage", update);
  };
}
function readTheme() {
  return localStorage.getItem("theme") === "light" ? "light" : "dark";
}
const links = [
  ["Home", "/"],
  ["Projects", "/projects"],
  ["Skills", "/skills"],
  ["About", "/about"],
  ["Contact", "/contact"],
];
export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const theme = useSyncExternalStore(subscribe, readTheme, () => "dark");
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  function toggle() {
    localStorage.setItem("theme", theme === "dark" ? "light" : "dark");
    window.dispatchEvent(new Event("themechange"));
  }
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          trigger.current.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap nav">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <span aria-hidden="true">&lt;/&gt;</span>Kawser<span>.</span>
        </Link>
        <button
          className="icon menu-toggle"
          aria-label="Navigation menu"
          aria-expanded={open}
          aria-controls="links"
          ref={trigger}
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav id="links" className={open ? "open" : ""}>
          {links.map(([label, url]) => (
            <Link
              href={url}
              key={url}
              aria-current={path === url ? "page" : undefined}
              className={
                url !== "/" && path.startsWith(url + "/") ? "active" : ""
              }
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="actions">
          <button
            className="icon"
            aria-label={
              "Switch to " + (theme === "light" ? "dark" : "light") + " theme"
            }
            onClick={toggle}
          >
            {theme === "light" ? <FiMoon /> : <FiSun />}
          </button>
          <Link
            className="button small"
            href="/contact"
            onClick={() => setOpen(false)}
          >
            Let’s talk <FiArrowUpRight />
          </Link>
        </div>
      </div>
    </header>
  );
}
