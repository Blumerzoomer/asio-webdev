import Image from "next/image";
import Link from "next/link";
import { routes } from "@/lib/routes";

export default function Logo() {
  return (
    <Link href={routes.home} className="flex items-center" aria-label="ASIG Home">
      <Image
        src="/images/logos/asio-logo.svg"
        alt="ASIG Logo"
        width={85}
        height={28}
      />
    </Link>
  );
}

