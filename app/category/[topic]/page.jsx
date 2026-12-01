import {Library,topics} from "../../library";
export const dynamicParams=false;
export function generateStaticParams(){return Object.keys(topics).map(topic=>({topic}));}
export async function generateMetadata({params}){return {title:topics[(await params).topic]};}
export default async function Category({params}){return <Library topic={(await params).topic}/>;}

