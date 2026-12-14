"use client";

import { useEffect, useState } from "react";
import Modalform from "./modal-form";
import "./playbook-modal.css";

export default function Modal() {
  const [isOpen, setIsOpen] = useState(false);

  // Event se modal open
  useEffect(() => {
    const open = () => setIsOpen(true);
    window.addEventListener("open-modal", open);
    return () => window.removeEventListener("open-modal", open);
  }, []);

  // Esc se band + background scroll lock
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="pbm-overlay"
      onClick={() => setIsOpen(false)}
      role="dialog"
      aria-modal="true"
    >
      <div className="pbm-box" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close"
          className="pbm-close"
        >
          &times;
        </button>

        <Modalform />
      </div>
    </div>
  );
}