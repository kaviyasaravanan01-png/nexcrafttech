"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const noopSubscribe = () => () => {};

/**
 * Mobile-only action bar in the thumb zone; appears after the user has read a little.
 *
 * It is rendered through a portal into <body>: the page-transition wrapper applies a CSS
 * transform, which would otherwise turn `position: fixed` into page-relative positioning.
 * Side padding leaves room for the floating WhatsApp and chatbot buttons.
 */
export default function StickyEnrollBar() {
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div className={`tc-sticky-bar${visible ? " is-visible" : ""}`} aria-hidden={!visible}>
      <a className="tc-btn tc-btn-primary" href="#enquire" tabIndex={visible ? 0 : -1}>
        Request a callback
      </a>
    </div>,
    document.body
  );
}
