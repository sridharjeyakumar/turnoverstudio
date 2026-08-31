import Link from "next/link";
import Container from "./Container";
import Button from "./Button";
import { ChevronDownIcon } from "./icons";

const NAV_LINKS = [
  { href: "/#services", label: "Services", hasDropdown: true },
  { href: "/#engine", label: "The Turnover Engine", hasDropdown: false },
  { href: "/#why-us", label: "Why us", hasDropdown: false },
  { href: "/#case-studies", label: "Case Studies", hasDropdown: true },
  { href: "/contact", label: "Contact", hasDropdown: false }
];

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="text-xl tracking-tight text-slate-900">
          <span className="font-extrabold">TURNOVER</span>
          <span className="font-semibold">STUDIO</span>
        </Link>

        <nav className="hidden items-center gap-8 text-[15px] font-medium text-slate-800 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="flex items-center hover:text-slate-950"
            >
              {link.label}
              {link.hasDropdown && <ChevronDownIcon className="ml-1" />}
            </Link>
          ))}
        </nav>

        <Button href="/contact" className="!px-6 !py-3 text-sm">
          Book a consultation
        </Button>
      </Container>
    </header>
  );
}
