import { useEffect, useRef, useState } from "react";
import "./fox.css";

export default function PaperFox() {
  const [playing, setPlaying] = useState(false);
  const dialog = useRef(null);
  const frame = useRef(null);
  const fox = useRef(null);

  useEffect(() => {
    if (!playing) return;
    const modal = dialog.current;
    function receive(event) {
      if (
        event.origin === location.origin &&
        event.source === frame.current?.contentWindow &&
        event.data === "close-fold"
      )
        setPlaying(false);
    }
    window.addEventListener("message", receive);
    modal.showModal();
    return () => {
      window.removeEventListener("message", receive);
      modal.close();
      fox.current?.focus({ preventScroll: true });
    };
  }, [playing]);

  return (
    <>
      <button
        ref={fox}
        className="paper-fox"
        title="Follow the paper fox"
        aria-label="Follow the paper fox"
        aria-haspopup="dialog"
        onClick={() => setPlaying(true)}
      >
        <svg viewBox="0 0 92 70" aria-hidden="true">
          <ellipse cx="46" cy="62" rx="32" ry="3" fill="#3f362524" />
          <g className="brush">
            <path d="M54 46L68 34 89 22 81 47 64 56 50 54Z" fill="#e85a15" />
            <path d="M54 46L89 22 73 42 56 50Z" fill="#ff9428" />
            <path d="M89 22L81 47 73 42 72 32Z" fill="#fff3cc" />
          </g>
          <path d="M26 49V61H33L39 46M50 43L54 61H61L60 48" fill="#762e23" />
          <path d="M22 38L30 29 52 33 63 50 34 56Z" fill="#f75f13" />
          <path d="M30 29L53 33 63 50 36 42Z" fill="#ff952c" />
          <path d="M25 35L36 42 34 56Z" fill="#fff0c8" />
          <path d="M7 32L17 21 20 7 28 19 43 5 40 32 24 43Z" fill="#ee5916" />
          <path d="M8 32L18 20 29 19 38 31 25 38Z" fill="#ff972c" />
          <path d="M7 32L20 33 29 29 41 30 25 43Z" fill="#fff2cf" />
          <path d="M32 21L41 11 38 25ZM6 31H12L9 35Z" fill="#4b2731" />
          <circle cx="19" cy="26" r="2.35" fill="#29202b" />
          <path d="M5 8L7 14 11 16 7 18 5 24 4 18 0 16 4 14Z" fill="#b57828" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        className="fold"
        aria-label="Tomorrow, the Sea"
        onCancel={(e) => {
          e.preventDefault();
          setPlaying(false);
        }}
      >
        {playing && (
          <iframe
            ref={frame}
            src="/fold/index.html"
            title="Tomorrow, the Sea · Mañana, el mar"
            onLoad={() => frame.current?.focus()}
          />
        )}
      </dialog>
    </>
  );
}
