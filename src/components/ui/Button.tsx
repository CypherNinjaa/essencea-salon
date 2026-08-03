import Link from "next/link";

interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "white" | "outline";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-sm font-medium tracking-wide transition-all duration-300 active:scale-[0.97]";

  const variants = {
    primary:
      "bg-gold-gradient text-white hover:shadow-lg hover:shadow-gold/25 hover:scale-[1.02]",
    secondary:
      "bg-deep-green text-white hover:bg-deep-green/90 hover:shadow-lg hover:scale-[1.02]",
    white:
      "bg-white text-salon-black hover:bg-gray-100 hover:shadow-lg hover:scale-[1.02]",
    outline:
      "border-2 border-gold text-gold hover:bg-gold hover:text-white hover:scale-[1.02]",
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        style={{ fontFamily: "var(--font-jost)" }}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      style={{ fontFamily: "var(--font-jost)" }}
    >
      {children}
    </button>
  );
}
