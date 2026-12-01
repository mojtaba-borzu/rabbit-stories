import StoryText from './story-text';
import Link from "next/link";
import CategoryNav from './category-nav';
import archive from "./stories.json";
export const stories = [...archive].reverse().sort((a, b) => {
  const byDate = (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
  return byDate || Number(b.category === "ai") - Number(a.category === "ai");
});
export const topics = {voice:"Trust & voice", decisions:"Decisions & ownership", load:"Workload & boundaries", ai:"AI & judgment", customers:"Customers & sales", operations:"Operations & quality"};

export function Library({topic}) {
  const selection = stories.filter(s => !topic || s.category === topic);
  return <section id="library" className="library">
    <div className="sectionhead"><div><span className="eyebrow">FIELD ARCHIVE</span><h2>{topic ? topics[topic] : "Story library"}</h2></div><span className="count">{selection.length} stories</span></div>
    <CategoryNav topic={topic} options={topics}/>
    <div className="grid">{selection.map(s=><Link className="card" href={"/stories/"+s.slug+"/"} key={s.slug}>
      <img src={"/orbit-"+s.art+".webp"} alt={s.alt} width="512" height="512" loading="lazy"/>
      <div><small>{topics[s.category]}</small><h3><StoryText>{s.title}</StoryText></h3><p><StoryText>{s.intro}</StoryText></p></div>
    </Link>)}</div>
  </section>;
}





