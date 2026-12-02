import "./globals.css";

export const metadata = { title: "Gênio Quiz" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
