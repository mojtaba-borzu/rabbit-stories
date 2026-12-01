import Link from "next/link";
import Theme from "./theme";
import "./globals.css";
export const metadata={title:{default:"Burrow Orbit",template:"%s · Burrow Orbit"},description:"Illustrated field stories about the psychology of small teams."};
export default function Layout({children}){
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{document.documentElement.dataset.theme=localStorage.getItem('burrow-theme')==='light'?'light':'dark'}catch{}"}}/></head><body>
    <header><Link href="/" className="brand"><i aria-hidden="true">✦</i> Burrow Orbit</Link><nav><Link href="/#library">Story library</Link><Theme/></nav></header>
    <main>{children}</main>
    <footer><Link className="brand" href="/">✦ Burrow Orbit</Link><span>Written by Mojtaba Borzu</span></footer>
  </body></html>;
}
