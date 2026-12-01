import Link from "next/link";
import {stories,topics} from "../../library";
export const dynamicParams=false;
export function generateStaticParams(){return stories.map(({slug})=>({slug}));}
export async function generateMetadata({params}){const {slug}=await params;return {title:stories.find(s=>s.slug===slug).title};}
export default async function Reader({params}){
  const {slug}=await params;
  const s=stories.find(item=>item.slug===slug);
  const related=stories.find(item=>item.category===s.category && item.slug!==slug);
  return <article className="reader"><Link href={"/category/"+s.category+"/"}>{topics[s.category]}</Link>
    <h1>{s.title}</h1><p className="intro">{s.intro}</p><img src={"/orbit-"+s.art+".webp"} alt={s.alt} width="512" height="512"/>
    <div className="prose"><p>{s.opening}</p><p>{s.turn}</p><p>{s.ending}</p>
    <aside><small>TEAM FIELD NOTE</small><h2>{s.concept}</h2><p>{s.lesson}</p></aside>
    <Link href={"/stories/"+related.slug+"/"}>Read next · {related.title}</Link></div></article>;
}
