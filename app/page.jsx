import StoryText from './story-text';
import Link from "next/link";
import {Library,stories} from "./library";
export default function Home(){
  const featured=stories[0];
  return <><section className="hero"><div className="heroCopy"><span className="eyebrow"><b>✦</b> THE ORBITAL JOURNAL</span>
    <h1>Small teams.<br/><em>Big orbits.</em></h1>
    <p>Field stories from a rabbit farm in space, exploring the invisible forces that shape how small teams work.</p>
    <Link className="cta" href="#library">Explore the stories</Link></div>
    <Link className="planet" href={"/stories/"+featured.slug+"/"}><img src={"/orbit-"+featured.art+".webp"} alt={featured.alt} width="512" height="512"/><div className="tag"><small>LATEST STORY</small><strong><StoryText>{featured.title}</StoryText></strong></div></Link>
  </section><Library/></>;
}


