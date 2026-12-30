"use client";

import { useEffect, useRef, useState } from "react";

const SEEN = "dare-schools:leaving-notice";

function alreadySeen() {
  try { return window.sessionStorage.getItem(SEEN) === "yes"; } catch { return false; }
}

/** The first time in a visit that a link leads to another website, explain how to stay safe there. */
export default function LeavingNotice() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [target, setTarget] = useState<{ href: string; site: string } | null>(null);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link || !/^https?:$/.test(link.protocol) || link.origin === window.location.origin) return;
      if (dialog.current?.contains(link) || alreadySeen()) return;
      event.preventDefault();
      setTarget({ href: link.href, site: link.hostname.replace(/^www\./, "") });
      dialog.current?.showModal();
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const close = () => dialog.current?.close();
  function proceed() {
    try { window.sessionStorage.setItem(SEEN, "yes"); } catch { /* The notice simply shows again. */ }
    close();
  }

  return (
    <dialog ref={dialog} className="leaving-notice" aria-labelledby="leaving-title">
      <h2 id="leaving-title">You are leaving DARE Schools</h2>
      <p>This opens <b>{target?.site}</b>, a website for people of all ages.</p>
      <ul>
        <li>In primary school? Ask an adult to look with you.</li>
        <li>Don’t type your name, phone number, address or school.</li>
        <li>If something upsets you, close it and tell an adult you trust.</li>
      </ul>
      <div className="button-row">
        <button type="button" className="button button-quiet" onClick={close}>Stay here</button>
        <a className="button" href={target?.href} target="_blank" rel="noopener noreferrer" onClick={proceed}>Continue ↗</a>
      </div>
    </dialog>
  );
}
