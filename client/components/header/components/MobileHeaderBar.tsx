import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { routes } from "@/lib/routes";

interface MobileHeaderBarProps {
  isMenuOpen: boolean;
  onToggle: () => void;
}

export default function MobileHeaderBar({ isMenuOpen, onToggle }: MobileHeaderBarProps) {
  return (
    <div className="md:hidden flex items-center justify-between h-[60px] w-full">
      <Link href={routes.home} className="flex items-center" aria-label="ASIG Home">
        <Image
          src="/images/logos/asio-logo.svg"
          alt="ASIG Logo"
          width={85}
          height={28}
          className="w-[85px] h-[28px]"
        />
      </Link>

      <button
        onClick={onToggle}
        className="p-2 rounded-md text-black hover:bg-gray-100 transition-colors"
        aria-label="Toggle menu"
      >
        {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>
    </div>
  );
}

