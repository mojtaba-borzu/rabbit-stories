import StoryText from './story-text';
import Link from "next/link";
import {Library,stories} from "./library";
export default function Home(){
  const featured=stories[0];
  return <><section className="hero"><div className="heroCopy"><span className="eyebrow"><b>✦</b> THE ORBITAL JOURNAL</span>
    <h1><StoryText>{featured.title}</StoryText></h1>
    <p><StoryText>{featured.intro}</StoryText></p>
    <Link className="cta" href={"/stories/"+featured.slug+"/"}>Read the story</Link></div>
    <Link className="planet" href={"/stories/"+featured.slug+"/"}><img src={"/orbit-"+featured.art+".webp"} alt={featured.alt} width="512" height="512"/><div className="tag"><small>LATEST STORY</small><strong><StoryText>{featured.title}</StoryText></strong></div></Link>
  </section><Library/></>;
}



