import Link from "next/link";
import OfflineReader from './offline-reader';
import Theme from "./theme";
import "./globals.css";
export const viewport={themeColor:"#10101e"};
export const metadata={manifest:"/manifest.webmanifest",icons:{icon:"/icons/orbit-48.png",apple:"/icons/orbit-180.png"},appleWebApp:{capable:true,title:"Burrow Orbit"},title:{default:"Burrow Orbit",template:"%s · Burrow Orbit"},description:"Illustrated field stories about the psychology of small teams."};
export default function Layout({children}){
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{document.documentElement.dataset.theme=localStorage.getItem('burrow-theme')==='light'?'light':'dark'}catch{}"}}/></head><body><OfflineReader/>
    <header><Link href="/" className="brand"><img className="brand-logo" src="/icons/orbit-96.png" width="40" height="40" alt=""/> Burrow Orbit</Link><nav><Link href="/#library">Story library</Link><Theme/></nav></header>
    <main>{children}</main>
    <footer><Link className="brand" href="/"><img className="brand-logo" src="/icons/orbit-96.png" width="40" height="40" alt=""/> Burrow Orbit</Link><span>Written by Mojtaba Borzu</span></footer>
  </body></html>;
}


