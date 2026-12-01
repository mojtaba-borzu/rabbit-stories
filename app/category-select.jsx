"use client";

import { useRouter } from "next/navigation";

export default function CategorySelect({ topic, options }) {
  const router = useRouter();
  return <label className="category-select">
    <span>Category</span>
    <select value={topic || "all"} onChange={event => {
      const key = event.target.value;
      router.push(key === "all" ? "/#library" : "/category/" + key + "/#library");
    }}>
      <option value="all">All stories</option>
      {Object.entries(options).map(([key, label]) =>
        <option key={key} value={key}>{label}</option>)}
    </select>
  </label>;
}
