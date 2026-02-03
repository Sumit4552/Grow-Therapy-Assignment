import "./globals.css";

export const metadata = {
  title: "Therapy Website",
  description: "Grow My Therapy Assignment",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
