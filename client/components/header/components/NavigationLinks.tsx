import Link from "next/link";
import styles from "../styles/Header.module.css";
import { navigationLinks } from "@/lib/routes";

interface NavigationLinksProps {
  isBank?: boolean;
}

export default function NavigationLinks({ isBank = false }: NavigationLinksProps) {
  return (
    <ul className="hidden md:flex items-center gap-[17px] flex-1 justify-center list-none m-0 p-0">
      {navigationLinks.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className={`text-[#000000] hover:opacity-80 transition-opacity ${isBank ? styles.bankNavLink : styles.navLink}`}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
