"use client";

import { useRef, useState } from "react";

export default function ShareStory({ title, slug }) {
  const dialog = useRef(null);
  const field = useRef(null);
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");

  async function share() {
    const link = new URL("/stories/" + slug + "/", window.location.origin).href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url: link });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    setUrl(link);
    setMessage("");
    dialog.current.showModal();
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied.");
    } catch {
      field.current.focus();
      field.current.select();
      setMessage("Select Copy to copy the highlighted link.");
    }
  }

  return <>
    <button type="button" className="share-trigger" onClick={share} aria-label="Share this story" title="Share this story">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="m7.6 10.7 8.8-5.1m-8.8 7.7 8.8 5.1"/>
        <circle cx="5" cy="12" r="2.8"/><circle cx="19" cy="4.5" r="2.8"/><circle cx="19" cy="19.5" r="2.8"/>
      </svg>
    </button>
    <dialog className="share-dialog" ref={dialog} aria-labelledby="share-heading">
      <h2 id="share-heading">Share this story</h2>
      <p>{title}</p>
      <input ref={field} value={url} readOnly aria-label="Story link" onFocus={e => e.target.select()}/>
      <div className="share-actions">
        <button onClick={copy}>Copy link</button>
        <a href={"mailto:?subject=" + encodeURIComponent(title) + "&body=" + encodeURIComponent(url)}>Send by email</a>
      </div>
      <p role="status">{message}</p>
      <button onClick={() => dialog.current.close()}>Close</button>
    </dialog>
  </>;
}

