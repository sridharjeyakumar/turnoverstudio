import Link from "next/link";
import Container from "./Container";
import { TwitterIcon, InstagramIcon, LinkedinIcon } from "./icons";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Help Center" },
  { href: "/#why-us", label: "About" }
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xl font-extrabold tracking-tight text-white">LOGO</p>

        <div className="flex gap-4">
          <a href="#" aria-label="Twitter" className="text-slate-400 hover:text-white">
            <TwitterIcon />
          </a>
          <a href="#" aria-label="Instagram" className="text-slate-400 hover:text-white">
            <InstagramIcon />
          </a>
          <a href="#" aria-label="LinkedIn" className="text-slate-400 hover:text-white">
            <LinkedinIcon />
          </a>
        </div>
      </Container>

      <Container className="flex flex-col gap-4 border-t border-slate-800 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>TurnoverStudio © {year}. All rights reserved.</p>
        <nav className="flex flex-wrap gap-5">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
