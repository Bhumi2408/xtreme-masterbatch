"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/data";
import { useEnquiry } from "./Enquiry";
import Icon from "./Icon";

const SOLID_ROUTES = ["/contact-us"];

export default function Header() {
  const pathname = usePathname();
  const { open } = useEnquiry();
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [tab, setTab] = useState(false);
  const [openIdx, setOpenIdx] = useState(null); // dropdown opened by keyboard focus
  const [closedIdx, setClosedIdx] = useState(null); // dropdown force-closed after a click

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  // Close any dropdown on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpenIdx(null);
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Clicking a menu link closes its dropdown straight away
  const closeMenu = (i) => {
    setOpenIdx(null);
    setClosedIdx(i);
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  };

  const solid = scrolled || SOLID_ROUTES.includes(pathname);
  const active = (href) => href !== "/" && !href.includes("#") && pathname.startsWith(href);

  return (
    <>
      <header className={`hdr ${solid ? "hdr--solid" : ""}`}>
        <div className="hdr__in">
          <Link href="/" className="hdr__logo" aria-label="Xtreme Machines home">
            <Image src="/images/logo-white.png" alt="" fill preload sizes="168px" className="lg-white" />
            <Image src="/images/logo-color.png" alt="Xtreme Machines" fill preload sizes="168px" className="lg-color" />
          </Link>

          <ul className="hdr__nav">
            {nav.map((n, i) => (
              <li
                key={n.label}
                className={`hdr__item${openIdx === i ? " is-open" : ""}${closedIdx === i ? " is-closed" : ""}`}
                onMouseLeave={() => closedIdx === i && setClosedIdx(null)}
                onFocus={(e) => e.target.matches(":focus-visible") && setOpenIdx(i)}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpenIdx(null)}
              >
                <Link
                  href={n.href}
                  className={`hdr__link ${active(n.href) ? "is-active" : ""}`}
                  onClick={() => closeMenu(i)}
                >
                  {n.label}
                  {n.children && (
                    <svg className="hdr__chev" viewBox="0 0 10 10" aria-hidden="true">
                      <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  )}
                </Link>
                {n.children && (
                  <ul className="hdr__sub">
                    {n.children.map((c) => (
                      <li key={c.label}>
                        <Link href={c.href} onClick={() => closeMenu(i)}>
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="hdr__item">
              <button
                type="button"
                className="hdr__link"
                style={{ background: "none", border: 0, padding: 0 }}
                onClick={() => open("Factory Visit", "Book a Visit to our Factory")}
              >
                Book A Factory Visit
              </button>
            </li>
          </ul>

          <button className="hdr__burger" aria-label="Open menu" onClick={() => setDrawer(true)}>
            <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 5h18M3 9h18M3 13h18M3 17h18" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </div>
      </header>

      <div className={`drawer ${drawer ? "drawer--open" : ""}`} aria-hidden={!drawer}>
        <div className="drawer__top">
          <Image src="/images/logo-color.png" alt="Xtreme Machines" width={150} height={37} />
          <button aria-label="Close menu" onClick={() => setDrawer(false)}>
            <Icon name="close" size={28} />
          </button>
        </div>
        <ul>
          {nav.map((n) => (
            <li key={n.label}>
              <Link href={n.href} onClick={() => setDrawer(false)}>
                {n.label}
              </Link>
              {n.children && (
                <ul>
                  {n.children.map((c) => (
                    <li key={c.label}>
                      <Link href={c.href} onClick={() => setDrawer(false)}>
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="btns btns--left" style={{ marginTop: 28 }}>
          <button
            className="b-solid"
            onClick={() => {
              setDrawer(false);
              open("Factory Visit", "Book a Visit to our Factory");
            }}
          >
            Book A Factory Visit
          </button>
        </div>
      </div>

      <div className={`ftab ${tab ? "ftab--open" : ""}`}>
        <button className="ftab__btn" aria-label="Quick contact" aria-expanded={tab} onClick={() => setTab((v) => !v)}>
          <Icon name="circleLeft" size={24} strokeWidth={2} />
        </button>
        <div className="ftab__list">
          <a href={`tel:${site.phoneLinks[0]}`} aria-label="Call">
            <Icon name="phone" size={20} />
          </a>
          <a href={`mailto:${site.email}`} aria-label="Email">
            <Icon name="mail" size={20} />
          </a>
          <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <Icon name="facebook" size={20} />
          </a>
          <a href={site.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <Icon name="youtube" size={20} />
          </a>
        </div>
      </div>
    </>
  );
}
