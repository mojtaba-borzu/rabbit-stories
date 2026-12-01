"use client";

import { useRef, useState } from "react";

export default function ShareStory({ title, slug }) {
  const dialog = useRef(null);
  const field = useRef(null);
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");

  function open() {
    setUrl(new URL("/stories/" + slug + "/", window.location.origin).href);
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

  async function send() {
    try {
      await navigator.share({ title, url });
      dialog.current.close();
    } catch (error) {
      if (error.name !== "AbortError") setMessage("Try email or copy the link.");
    }
  }

  return <>
    <button className="share-trigger" onClick={open} aria-haspopup="dialog">Share</button>
    <dialog className="share-dialog" ref={dialog} aria-labelledby="share-heading">
      <h2 id="share-heading">Share this story</h2>
      <p>{title}</p>
      <input ref={field} value={url} readOnly aria-label="Story link" onFocus={e => e.target.select()}/>
      <div className="share-actions">
        <button onClick={copy}>Copy link</button>
        {url && typeof navigator.share === "function" && <button onClick={send}>Share via apps</button>}
        <a href={"mailto:?subject=" + encodeURIComponent(title) + "&body=" + encodeURIComponent(url)}>Send by email</a>
      </div>
      <p role="status">{message}</p>
      <button onClick={() => dialog.current.close()}>Close</button>
    </dialog>
  </>;
}
