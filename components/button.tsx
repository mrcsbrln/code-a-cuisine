"use client";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "olive" | "middle" | "dark" | "outline" | "creamy";
  type?: "button" | "submit" | "reset";
}

export default function Button({
  children,
  onClick,
  className = "",
  variant = "olive",
  type = "button",
}: ButtonProps) {
  const baseStyles =
    "px-6 py-2 rounded-sd font-medium transition-all duration-200 active:scale-95 cursor-pointer";

  const variantStyles = {
    olive: "bg-olive-green text-creamy hover:bg-opacity-90",
    middle: "bg-middle-green text-creamy hover:bg-opacity-90",
    dark: "bg-dark-green text-creamy hover:bg-opacity-90",
    creamy: "bg-creamy text-dark-green hover:bg-opacity-80",
    outline:
      "border-2 border-olive-green text-olive-green hover:bg-olive-green hover:text-creamy",
  };

  const combinedClasses =
    `${baseStyles} ${variantStyles[variant]} ${className}`.trim();

  return (
    <button onClick={onClick} className={combinedClasses}>
      {children}
    </button>
  );
}
