"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

/* Adds .in to .reveal elements as they scroll into view */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.classList.add("reveal-ready");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

export function Counter({ to, suffix = "", duration = 1600, plain = false }) {
  const ref = useRef(null);
  const [val, setVal] = useState(to);
  useEffect(() => {
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t) => {
        const p = Math.min((t - start) / duration, 1);
        setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);
  return (
    <span ref={ref}>
      {plain ? val : val.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/* Home hero: showroom coverflow like cosmos.in */
export function HeroCover({ items, interval = 4500 }) {
  const [i, setI] = useState(0);
  const n = items.length;
  useEffect(() => {
    const t = setTimeout(() => setI((v) => (v + 1) % n), interval);
    return () => clearTimeout(t);
  }, [i, n, interval]);

  const cls = (idx) => {
    if (idx === i) return "is-active";
    if (idx === (i - 1 + n) % n) return "is-prev";
    if (idx === (i + 1) % n) return "is-next";
    return "";
  };
  const [first, ...rest] = items[i].name.split(" ");

  return (
    <>
      <div className="cover">
        {items.map((it, idx) => (
          <div key={it.id} className={`cover__item ${cls(idx)}`} aria-hidden={idx !== i}>
            <div className={it.cut ? "cover__img cover__img--cut" : "cover__img"}>
              <Image src={it.cut || it.img} alt={it.name} fill preload={idx < 3} sizes="(max-width: 760px) 90vw, 760px" />
            </div>
          </div>
        ))}
      </div>
      <p className="cover__name">
        <b>{first}</b> <span>{rest.join(" ")}</span>
      </p>
      <div className="pills">
        {items.map((it, idx) => (
          <button key={it.id} className={idx === i ? "is-active" : ""} aria-label={`Show ${it.name}`} onClick={() => setI(idx)} />
        ))}
      </div>
    </>
  );
}

export function Carousel({ children, cols = 3, bare = false }) {
  const ref = useRef(null);
  const go = (dir) => {
    const el = ref.current;
    el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };
  return (
    <div className={`carousel ${cols === 4 ? "carousel--4" : ""}`}>
      <button className={`carousel__nav carousel__nav--prev ${bare ? "carousel__nav--bare" : ""}`} aria-label="Previous" onClick={() => go(-1)}>
        <Icon name="chevLeft" size={bare ? 30 : 20} strokeWidth={bare ? 1.4 : 1.6} />
      </button>
      <div className="carousel__track" ref={ref}>
        {children}
      </div>
      <button className={`carousel__nav carousel__nav--next ${bare ? "carousel__nav--bare" : ""}`} aria-label="Next" onClick={() => go(1)}>
        <Icon name="chevRight" size={bare ? 30 : 20} strokeWidth={bare ? 1.4 : 1.6} />
      </button>
    </div>
  );
}

/* Dark feature slider: image left, italic title + text right, dots */
export function FeatureSlider({ items, interval = 5000 }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setI((v) => (v + 1) % items.length), interval);
    return () => clearTimeout(t);
  }, [i, items.length, interval]);
  const it = items[i];
  return (
    <div className="fsl">
      <div className="fsl__img">
        <Image key={it.img} src={it.img} alt={it.title} fill sizes="(max-width: 860px) 100vw, 50vw" />
      </div>
      <div className="fsl__body">
        <button className="fsl__arrow" aria-label="Next feature" onClick={() => setI((i + 1) % items.length)}>
          <Icon name="chevRight" size={20} />
        </button>
        <h3>{it.title}</h3>
        <p>{it.text}</p>
        <div className="fsl__dots">
          {items.map((x, idx) => (
            <button key={x.title} className={idx === i ? "is-active" : ""} aria-label={x.title} onClick={() => setI(idx)} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* Machine Specs: model tabs + image + spec list */
export function SpecTabs({ table, images, labelCol = 0, cut = false }) {
  const [i, setI] = useState(0);
  const row = table.rows[i];
  // images can be plain paths or { src, cut } objects (cut = transparent cut-out)
  const pic = images[i % images.length];
  const src = typeof pic === "string" ? pic : pic.src;
  const isCut = typeof pic === "string" ? cut : pic.cut;
  return (
    <>
      <div className="tabs" role="tablist">
        {table.rows.map((r, idx) => (
          <button key={r[labelCol]} role="tab" aria-selected={idx === i} className={idx === i ? "is-active" : ""} onClick={() => setI(idx)}>
            {r[labelCol]}
          </button>
        ))}
      </div>
      <div className="specs__body">
        <div className={isCut ? "specs__img specs__img--cut" : "specs__img"}>
          <Image src={src} alt={row[labelCol]} fill sizes="(max-width: 860px) 100vw, 50vw" />
        </div>
        <ul className="specs__list">
          {table.head.map((h, c) =>
            c === labelCol ? null : (
              <li key={h}>
                <b>{h}:</b> {row[c]}
              </li>
            )
          )}
        </ul>
      </div>
    </>
  );
}

export function Gallery({ images, alt = "Xtreme Machines", cols = 4, tall = false }) {
  const [open, setOpen] = useState(-1);
  useEffect(() => {
    if (open < 0) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(-1);
      if (e.key === "ArrowRight") setOpen((v) => (v + 1) % images.length);
      if (e.key === "ArrowLeft") setOpen((v) => (v - 1 + images.length) % images.length);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, images.length]);
  return (
    <>
      <div className={`gal ${cols === 3 ? "gal--3" : ""} ${tall ? "gal--tall" : ""}`}>
        {images.map((src, idx) => (
          <button key={src} className="gal__it reveal" onClick={() => setOpen(idx)} aria-label={`Open image ${idx + 1}`}>
            <Image src={src} alt={`${alt} ${idx + 1}`} fill sizes="(max-width: 760px) 50vw, 25vw" />
          </button>
        ))}
      </div>
      {open >= 0 && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(-1)}>
          <button className="lightbox__btn lightbox__btn--x" aria-label="Close" onClick={() => setOpen(-1)}>
            <Icon name="close" size={22} />
          </button>
          <button
            className="lightbox__btn lightbox__btn--p"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open - 1 + images.length) % images.length);
            }}
          >
            <Icon name="chevLeft" size={22} />
          </button>
          <div className="lightbox__img" onClick={(e) => e.stopPropagation()}>
            <Image src={images[open]} alt={`${alt} ${open + 1}`} fill sizes="90vw" />
          </div>
          <button
            className="lightbox__btn lightbox__btn--n"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open + 1) % images.length);
            }}
          >
            <Icon name="chevRight" size={22} />
          </button>
        </div>
      )}
    </>
  );
}
