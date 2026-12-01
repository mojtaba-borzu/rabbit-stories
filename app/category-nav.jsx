"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export default function CategoryNav({ topic = "all", options }) {
  const rail = useRef(null);
  useEffect(() => {
    const nav = rail.current;
    const active = nav.querySelector('[aria-current="page"]');
    if (active && nav.scrollWidth > nav.clientWidth) {
      nav.scrollLeft += active.getBoundingClientRect().left - nav.getBoundingClientRect().left
        - (nav.clientWidth - active.offsetWidth) / 2;
    }
  }, [topic]);
  return <nav ref={rail} className="filters" aria-label="Story categories">
    {Object.entries({all: "All stories", ...options}).map(([key, label]) =>
      <Link key={key} aria-current={topic === key ? "page" : undefined}
        href={key === "all" ? "/#library" : "/category/" + key + "/#library"}>{label}</Link>)}
  </nav>;
}
