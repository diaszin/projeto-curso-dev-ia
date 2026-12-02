import { Comic_Neue } from "next/font/google";
import "./globals.css";

const comic = Comic_Neue({
  weight: "700",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-comic",
});

export const metadata = { title: "Gênio Quiz" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={comic.variable}>
      <body>{children}</body>
    </html>
  );
}
