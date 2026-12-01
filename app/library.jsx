import Link from "next/link";
import CategorySelect from './category-select';
import stories from "./stories.json";
export { stories };
export const topics = {voice:"Trust & voice", decisions:"Decisions & ownership", load:"Workload & boundaries"};

export function Library({topic}) {
  const selection = stories.filter(s => !topic || s.category === topic);
  return <section id="library" className="library">
    <div className="sectionhead"><div><span className="eyebrow">FIELD ARCHIVE</span><h2>{topic ? topics[topic] : "Story library"}</h2></div><span className="count">{selection.length} stories</span></div>
    <CategorySelect topic={topic} options={topics}/>
    <nav className="filters" aria-label="Story categories">{Object.entries({all:"All stories",...topics}).map(([key,label])=><Link key={key} aria-current={(topic || "all") === key ? "page":undefined} href={key === "all" ? "/#library" : "/category/"+key+"/#library"}>{label}</Link>)}</nav>
    <div className="grid">{selection.map(s=><Link className="card" href={"/stories/"+s.slug+"/"} key={s.slug}>
      <img src={"/orbit-"+s.art+".webp"} alt={s.alt} width="512" height="512" loading="lazy"/>
      <div><small>{topics[s.category]}</small><h3>{s.title}</h3><p>{s.intro}</p></div>
    </Link>)}</div>
  </section>;
}

