import "./globals.css";

export const metadata = {
  title: "Benedict Antonio Mervyn | Portfolio",
  description: "Data Science • Machine Learning • Big Data",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
