import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Remoter — Soft skills. Real proof. Remote careers.",
  description: "Remoter is a remote jobs platform for tech careers beyond coding. Show real proof, not just a resume."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <a className="logo" href="#top">Remoter<span>.</span></a>
          <nav aria-label="Main navigation">
            <a href="#roles">Roles</a><a href="#profile">Proof Profile</a><a href="#how">How it works</a><a href="#companies">For Companies</a>
            <a className="btn btn-small" href="#waitlist">Join Waitlist</a>
          </nav>
        </header>
        {children}
        <footer><strong>Remoter.</strong><span>Soft skills. Real proof. Remote careers.</span></footer>
      </body>
    </html>
  );
}
