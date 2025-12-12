import styles from "../styles/Header.module.css";
import { routes } from "@/lib/routes";

interface ActionButtonsProps {
  isBank?: boolean;
}

export default function ActionButtons({ isBank = false }: ActionButtonsProps) {
  return (
    <menu className="hidden md:flex items-center gap-3 list-none m-0 p-0">
      <li>
        <a
          href={routes.login}
          className={`flex items-center justify-center text-black ${isBank ? styles.bankActionButton : styles.actionButton}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Login
        </a>
      </li>
      <li>
        <a
          href={routes.signup}
          className={`flex items-center justify-center text-black ${isBank ? styles.bankActionButton : styles.actionButton}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Sign Up
        </a>
      </li>
    </menu>
  );
}
