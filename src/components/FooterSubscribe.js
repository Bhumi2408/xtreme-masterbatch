"use client";

import Icon from "./Icon";
import { site } from "@/lib/data";

/* Cosmos has an email-subscribe box here; ours asks for a call-back on WhatsApp (no backend needed). */
export default function FooterSubscribe() {
  function submit(e) {
    e.preventDefault();
    const v = new FormData(e.currentTarget).get("contact");
    const msg = `Please call me back about your compounding lines. My contact: ${v}`;
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    e.currentTarget.reset();
  }
  return (
    <form className="ftr__sub" onSubmit={submit}>
      <input name="contact" required placeholder="Enter your mobile for a call back" aria-label="Mobile number for call back" />
      <button type="submit" aria-label="Send">
        <Icon name="send" size={22} strokeWidth={1.8} />
      </button>
    </form>
  );
}
