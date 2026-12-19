"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Icon from "./Icon";
import { site, lines } from "@/lib/data";

const EnquiryContext = createContext({ open: () => {} });

const productOptions = [
  ...lines.map((l) => l.name),
  "Dispersion Kneader",
  "Single Shaft Shredder",
  "Die Face Cutter (Air / Water)",
  "Factory Visit",
  "Other",
];

export function EnquiryProvider({ children }) {
  const [state, setState] = useState({ open: false, product: "", title: "" });

  useEffect(() => {
    if (!state.open) return;
    const onKey = (e) => e.key === "Escape" && setState((s) => ({ ...s, open: false }));
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [state.open]);

  const open = (product = "", title = "") => setState({ open: true, product, title });
  const close = () => setState((s) => ({ ...s, open: false }));

  return (
    <EnquiryContext.Provider value={{ open }}>
      {children}
      {state.open && (
        <div className="modal" role="dialog" aria-modal="true" aria-label="Enquiry form" onClick={close}>
          <div className="modal__box" onClick={(e) => e.stopPropagation()}>
            <button className="modal__x" onClick={close} aria-label="Close">
              <Icon name="close" size={20} />
            </button>
            <p className="enq__q">Have a question about our products or services?</p>
            <h3 className="enq__t">{state.title || "Submit Your Enquiry"}</h3>
            <EnquiryForm defaultProduct={state.product} onDone={close} modal />
          </div>
        </div>
      )}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  return useContext(EnquiryContext);
}

export function EnquireButton({ product = "", title = "", className = "b-enq", children = "Enquire Now" }) {
  const { open } = useEnquiry();
  return (
    <button type="button" className={className} onClick={() => open(product, title)}>
      {children}
    </button>
  );
}

export function EnquiryForm({ defaultProduct = "", onDone, modal = false }) {
  const [sent, setSent] = useState(false);

  function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = [
      "*New Enquiry – Xtreme Machines Website*",
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email") || "-"}`,
      `Mobile: +91 ${f.get("phone")}`,
      `Interested In: ${f.get("product")}`,
      `Country / State / City: ${[f.get("country"), f.get("state"), f.get("city")].filter(Boolean).join(", ") || "-"}`,
      `Message: ${f.get("message") || "-"}`,
    ].join("\n");
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    setSent(true);
    e.currentTarget.reset();
    if (onDone) setTimeout(onDone, 1800);
  }

  return (
    <form className={`cform ${modal ? "cform--modal" : ""}`} onSubmit={submit}>
      <div className="cform__row cform__row--2">
        <label>
          <span>Name</span>
          <input name="name" required placeholder="Enter Name" />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" placeholder="Enter Email" />
        </label>
      </div>
      <div className="cform__row cform__row--3">
        <label>
          <span>Enter your Mobile Number*</span>
          <div className="cform__phone">
            <b>🇮🇳 +91</b>
            <input name="phone" type="tel" required pattern="[0-9\s\-]{8,}" placeholder="98XXXXXXXX" />
          </div>
        </label>
        <label>
          <span>Interested In*</span>
          <select name="product" required defaultValue={defaultProduct || ""}>
            <option value="" disabled>
              Select Product
            </option>
            {productOptions.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Your Message</span>
          <textarea name="message" placeholder="Enter Your Message" />
        </label>
      </div>
      <div className="cform__row cform__row--3">
        <label>
          <span>Country</span>
          <input name="country" placeholder="Enter Country" defaultValue="India" />
        </label>
        <label>
          <span>State</span>
          <input name="state" placeholder="Enter State" />
        </label>
        <label>
          <span>City</span>
          <input name="city" placeholder="Enter City" />
        </label>
      </div>
      <label className="cform__check">
        <input type="checkbox" required />
        <span>I agree to be contacted by Xtreme Machines regarding my enquiry.</span>
      </label>
      <div className="cform__submit">
        <button type="submit">Submit</button>
      </div>
      {sent && <p className="cform__ok">Thank you! Your enquiry has opened in WhatsApp — just press send.</p>}
    </form>
  );
}
