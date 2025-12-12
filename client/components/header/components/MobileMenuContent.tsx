import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { navigationLinks, routes } from "@/lib/routes";

interface MobileMenuContentProps {
  isClosing: boolean;
  onClose: () => void;
}

export default function MobileMenuContent({ isClosing, onClose }: MobileMenuContentProps) {
  return (
    <div
      className={`md:hidden fixed top-[6px] left-0 right-0 z-[9999] flex flex-col items-center pt-5 pb-5 px-[10px] rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-0 ${
        isClosing ? "menu-slide-up" : "menu-slide-down"
      }`}
      style={{
        background: "rgba(255, 255, 255, 0.29)",
        WebkitBackdropFilter: "blur(0px)",
        backdropFilter: "blur(0px)",
      }}
    >
      <button
        onClick={onClose}
        className="absolute top-[5px] right-[10px] p-2 text-black hover:opacity-70 transition-opacity flex items-center"
        aria-label="Close menu"
      >
        <X className="h-6 w-6" />
      </button>

      <div className="mb-8 mt-[-10px]">
        <Image
          src="/images/logos/asio-logo.svg"
          alt="ASIG Logo"
          width={85}
          height={28}
          className="w-[85px] h-[28px]"
        />
      </div>

      <ul className="flex flex-col items-center gap-6 mb-8 list-none m-0 p-0">
        {navigationLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-black hover:opacity-70 transition-opacity font-medium text-sm"
              onClick={onClose}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <menu className="flex items-center gap-3 list-none m-0 p-0">
        <li>
          <a
            href={routes.login}
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gray-100 text-black hover:bg-gray-200 transition-colors font-medium text-sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            Login
          </a>
        </li>
        <li>
          <a
            href={routes.signup}
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gray-100 text-black hover:bg-gray-200 transition-colors font-medium text-sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sign Up
          </a>
        </li>
      </menu>
    </div>
  );
}

