"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function OfflineReader() {
  const pathname = usePathname();
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    let active = true;
    navigator.serviceWorker.register("/sw.js", {updateViaCache: "none"})
      .then(() => navigator.serviceWorker.ready)
      .then(reg => {
        if (!active) return;
        const image = document.querySelector(".reader img");
        reg.active?.postMessage({type: "save-page", pathname, image: image?.getAttribute("src")});
      }).catch(() => {});
    return () => { active = false; };
  }, [pathname]);
  useEffect(() => {
    function navigateOffline(event) {
      if (navigator.onLine || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.("a[href]");
      if (!link || link.origin !== location.origin || link.pathname === location.pathname) return;
      event.preventDefault();
      location.assign(link.href);
    }
    document.addEventListener("click", navigateOffline, true);
    return () => document.removeEventListener("click", navigateOffline, true);
  }, []);
  return null;
}
