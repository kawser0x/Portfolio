"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { FiArrowUpRight, FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi2";

const themes = [
  { id: "dark", label: "Dark", icon: FiMoon },
  { id: "midnight", label: "Midnight", icon: HiOutlineSparkles },
  { id: "light", label: "Light", icon: FiSun },
];

function subscribe(update) {
  function syncTheme(event) {
    if (event.key !== "theme" && event.key !== null) return;
    document.documentElement.dataset.theme =
      themes.find(({ id }) => id === event.newValue)?.id ?? "dark";
    update();
  }
  window.addEventListener("themechange", update);
  window.addEventListener("storage", syncTheme);
  return () => {
    window.removeEventListener("themechange", update);
    window.removeEventListener("storage", syncTheme);
  };
}
function readTheme() {
  return document.documentElement.dataset.theme;
}
function nextTheme(theme) {
  const index = themes.findIndex(({ id }) => id === theme);
  return themes[(index + 1) % themes.length];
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
  const current = themes.find(({ id }) => id === theme) ?? themes[0];
  const label = "Switch to " + nextTheme(theme).label + " theme";

  useEffect(() => {
    if (!open) return;
    const mobile = window.matchMedia("(max-width: 900px)");
    const close = () => setOpen(false);
    function outside(event) {
      if (!trigger.current?.closest("header")?.contains(event.target)) close();
    }
    mobile.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      mobile.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  function cycleTheme() {
    setOpen(false);
    const selected = nextTheme(readTheme()).id;
    document.documentElement.dataset.theme = selected;
    try {
      localStorage.setItem("theme", selected);
    } catch {
      // The theme still works for this tab when storage is unavailable.
    }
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
        if (open && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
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
            type="button"
            className="icon theme-cycle"
            aria-label={label}
            title={label}
            onClick={cycleTheme}
          >
            <current.icon aria-hidden="true" />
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
