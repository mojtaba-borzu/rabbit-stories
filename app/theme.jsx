"use client";
import {useEffect,useState} from "react";
export default function Theme() {
  const [light,setLight]=useState(false);
  useEffect(()=>setLight(document.documentElement.dataset.theme==="light"),[]);
  function toggle(){
    const next=light?"dark":"light";
    document.documentElement.dataset.theme=next;
    setLight(!light);
    try { localStorage.setItem("burrow-theme",next); } catch {}
  }
  return <button className="theme" aria-label={light?"Switch to dark theme":"Switch to light theme"} onClick={toggle}><span aria-hidden="true">{light?"☾":"☼"}</span></button>;
}
