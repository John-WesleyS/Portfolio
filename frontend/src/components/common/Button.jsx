import { Link } from "react-router-dom";

export const Button = ({
  children,
  to,
  href,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  icon,
  iconPosition = "right",
  disabled = false,
  ...props
}) => {
  const baseClasses = "inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const sizeClasses = {
    sm: "px-4 py-1.5 text-xs",
    md: "px-6 py-2.5 text-sm",
    lg: "px-8 py-3 text-base font-semibold"
  };

  const variantClasses = {
    primary: "bg-[var(--accent-violet)] hover:bg-[#7c3aed] text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] active:scale-95",
    secondary: "glass-panel hover:bg-white/10 text-white border border-[var(--surface-border)] active:scale-95",
    outline: "border border-[var(--accent-violet)] text-[var(--accent-light)] hover:bg-[var(--accent-violet)]/15 active:scale-95",
    ghost: "text-gray-300 hover:text-white hover:bg-white/5 active:scale-95"
  };

  const combinedClasses = `${baseClasses} ${sizeClasses[size] || sizeClasses.md} ${variantClasses[variant] || variantClasses.primary} ${className}`;

  const content = (
    <>
      {icon && iconPosition === "left" && <span className="text-current">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span className="text-current">{icon}</span>}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={combinedClasses} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={combinedClasses} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} disabled={disabled} className={combinedClasses} {...props}>
      {content}
    </button>
  );
};

export default Button;
