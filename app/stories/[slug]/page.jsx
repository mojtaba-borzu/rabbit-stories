import ShareStory from '../../share-story';
import StoryText from '../../story-text';
import Link from "next/link";
import {stories,topics} from "../../library";
export const dynamicParams=false;
export function generateStaticParams(){return stories.map(({slug})=>({slug}));}
export async function generateMetadata({params}){const {slug}=await params;return {title:stories.find(s=>s.slug===slug).title};}
export default async function Reader({params}){
  const {slug}=await params;
  const s=stories.find(item=>item.slug===slug);
  const related=stories.find(item=>item.category===s.category && item.slug!==slug);
  return <article className="reader"><div className="reader-top"><Link href={"/category/"+s.category+"/"}>{topics[s.category]}</Link><ShareStory key={slug} title={s.title} slug={slug}/></div>
    <h1><StoryText>{s.title}</StoryText></h1>{!s.opening.startsWith(s.intro) && <p className="intro"><StoryText>{s.intro}</StoryText></p>}<img src={"/orbit-"+s.art+".webp"} alt={s.alt} width="512" height="512"/>
    <div className="prose"><p><StoryText>{s.opening}</StoryText></p><p><StoryText>{s.turn}</StoryText></p><p><StoryText>{s.ending}</StoryText></p>
    <Link href={"/stories/"+related.slug+"/"}>Read next · <StoryText>{related.title}</StoryText></Link></div></article>;
}



