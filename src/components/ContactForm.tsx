"use client";

import { useState } from "react";

/**
 * The newsletter / contact form (Figma NEW Q3 Frames 132–136): name and email fields, a
 * "What's on your jam?" box and a "V" button, each an outlined box (0.8px #F0E6E6), Brygada Medium
 * 26, placeholders #B0A5A5, letter spacing -4%. On desktop the boxes keep their Figma positions
 * (relative to y 4095); on mobile they stack.
 *
 * The V button animates (hover: it fills white, as Figma's "V HOVER" variant; click: the V flies up and drops
 * back in, the fields clear) so the visitor sees the message "go". This is a student concept site with
 * no server, so nothing is actually delivered, and a small note under the form says so.
 */
const u = (n: number) => `calc(var(--u) * ${n})`;
const box = "border-[0.8px] border-[#f0e6e6] bg-transparent text-[#f0e6e6] outline-none placeholder:text-[#b0a5a5] focus:border-white";

export function ContactForm({ mobile = false }: { mobile?: boolean }) {
  const [sent, setSent] = useState(false); // the note stays once shown
  const [msg, setMsg] = useState("");
  const [focus, setFocus] = useState(false);
  const [flying, setFlying] = useState(0); // a new key per click replays the animation
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setMsg("");
    setSent(true);
    setFlying((n) => n + 1);
  };
  const note = sent ? "Sent! (A concept site: the message isn’t delivered anywhere.)" : "";
  const sendClass = `q-send ${flying ? "is-sent" : ""}`;
  const V = <span key={flying} className="q-send__v">V</span>;
  // the "What's on your jam?" placeholder with a blinking cursor bar, so it reads as a place to write
  const jamProps = {
    name: "message",
    "aria-label": "Message",
    value: msg,
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => setMsg(e.target.value),
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
  };
  const jamHint = (
    <span aria-hidden className="pointer-events-none absolute left-0 top-0 whitespace-nowrap text-[#b0a5a5]" style={{ display: msg ? "none" : undefined }}>
      What’s on your jam?<span className={focus ? "opacity-0" : "q-caret"}>|</span>
    </span>
  );

  if (mobile) {
    return (
      <form onSubmit={onSubmit} className="flex flex-col gap-3 text-lg font-medium tracking-[-0.04em]">
        <div className="flex gap-3">
          <input aria-label="Name" name="name" placeholder="name" autoComplete="name" className={`${box} min-w-0 flex-1 p-2 text-center`} />
          <input aria-label="Email" name="email" type="email" placeholder="email" autoComplete="email" className={`${box} min-w-0 flex-1 p-2 text-center`} />
        </div>
        <div className="flex gap-3">
          <div className="relative flex min-w-0 flex-1">
            <textarea {...jamProps} rows={3} className={`${box} min-w-0 flex-1 resize-none p-2`} />
            <span className="pointer-events-none absolute left-2 top-2">{jamHint}</span>
          </div>
          <button type="submit" aria-label="Send" onAnimationEnd={() => setFlying(0)} className={`${box} ${sendClass} w-16 text-[#b0a5a5]`}>
            {V}
          </button>
        </div>
        <p role="status" className="text-xs opacity-70">{note}</p>
      </form>
    );
  }

  const f = { fontSize: u(26) };
  return (
    <form onSubmit={onSubmit} className="font-medium leading-[1.154] tracking-[-0.04em]">
      <input
        aria-label="Name"
        name="name"
        placeholder="name"
        autoComplete="name"
        className={`${box} absolute text-center`}
        style={{ left: u(435), top: 0, width: u(273), height: u(55), padding: u(10), ...f }}
      />
      <input
        aria-label="Email"
        name="email"
        type="email"
        placeholder="email"
        autoComplete="email"
        className={`${box} absolute text-center`}
        style={{ left: u(728), top: 0, width: u(273), height: u(55), padding: u(10), ...f }}
      />
      <textarea
        {...jamProps}
        className={`${box} absolute resize-none`}
        style={{ left: u(436), top: u(113), width: u(716), height: u(113), padding: `${u(13.5)} ${u(7.3)}`, ...f }}
      />
      <span className="pointer-events-none absolute" style={{ left: `calc(${u(436)} + ${u(7.3)} + 0.8px)`, top: `calc(${u(113)} + ${u(13.5)} + 0.8px)`, ...f }}>
        {jamHint}
      </span>
      <button
        type="submit"
        aria-label="Send"
        onAnimationEnd={() => setFlying(0)}
        className={`${box} ${sendClass} absolute text-[#b0a5a5]`}
        style={{ left: u(1165), top: u(113), width: u(129), height: u(113), ...f }}
      >
        {V}
      </button>
      <p role="status" className="absolute opacity-70" style={{ left: u(436), top: u(240), fontSize: u(14), color: "#f0e6e6", letterSpacing: 0 }}>
        {note}
      </p>
    </form>
  );
}
