"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import styles from "../styles/Header.module.css";
import { navigationLinks, routes } from "@/lib/routes";

interface MobileMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenuModal({ isOpen, onClose }: MobileMenuModalProps) {
  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
        onClick={onClose}
        aria-hidden="true"
      />
      <dialog
        open={isOpen}
        className="md:hidden fixed inset-0 z-50 flex items-center justify-center p-4 m-0 bg-transparent border-0"
        aria-label="Mobile navigation menu"
        style={{ maxWidth: "100vw", maxHeight: "100vh" }}
      >
        <div className="bg-gray-100 rounded-2xl p-6 w-full max-w-sm relative flex flex-col items-center">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-black hover:opacity-70 transition-opacity"
            aria-label="Close menu"
          >
            <X className="h-6 w-6" />
          </button>

          <div className="mb-8 mt-4">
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
                  className={`text-black hover:opacity-70 transition-opacity font-medium ${styles.mobileNavLink}`}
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
                className={`flex items-center justify-center text-black ${styles.actionButton}`}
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
                className={`flex items-center justify-center text-black ${styles.actionButton}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Sign Up
              </a>
            </li>
          </menu>
        </div>
      </dialog>
    </>
  );
}

