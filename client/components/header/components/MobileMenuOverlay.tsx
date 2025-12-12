interface MobileMenuOverlayProps {
  isClosing: boolean;
  onClose: () => void;
}

export default function MobileMenuOverlay({ isClosing, onClose }: MobileMenuOverlayProps) {
  return (
    <div
      className={`md:hidden fixed inset-0 z-[9998] bg-black/40 backdrop-blur-md transition-opacity duration-300 ${
        isClosing ? "opacity-0" : "opacity-100"
      }`}
      onClick={onClose}
      aria-hidden="true"
    />
  );
}

