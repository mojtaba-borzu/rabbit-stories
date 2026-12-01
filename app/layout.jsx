import "./globals.css";

export const metadata = { title: "دفتر لانه", description: "روزنامهٔ مصور مزرعهٔ هویج" };

export default function RootLayout({ children }) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}
