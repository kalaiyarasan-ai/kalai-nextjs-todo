import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Link from "next/link";
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <provider>
          <nav className="navbar">
        <div className="div">
          <span className="span">NextJS APP</span>
          <Link href="/home" className="li">Home</Link>
          <Link href="/about" className="li">About</Link>
          <Link href="/contact" className="li">Contact Us</Link>
          <Link href="/users" className="li">Users</Link>
          <Link href="/todo" className="li">Todo</Link>
        </div>
      </nav>
        </provider>
        {children}
      </body>
    </html>
  );
}
