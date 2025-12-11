interface Props {
  onClick: () => void;
  isOpen?: boolean;
}

export function HamburgerButton({ onClick, isOpen = false }: Props) {
  return (
    <button
      onClick={onClick}
      aria-label="Toggle menu"
      aria-expanded={isOpen}
      className="flex md:hidden flex-col justify-between w-8 h-6 items-center"
    >
      <span
        className={`block h-0.5 w-full bg-black rounded transform transition duration-300 ${
          isOpen ? "translate-y-1 rotate-45" : ""
        }`}
      />
      <span
        className={`block h-0.5 w-full bg-black rounded transition-opacity duration-200 ${
          isOpen ? "opacity-0" : "opacity-100"
        }`}
      />
      <span
        className={`block h-0.5 w-full bg-black rounded transform transition duration-300 ${
          isOpen ? "-translate-y-1 -rotate-45" : ""
        }`}
      />
    </button>
  );
}
