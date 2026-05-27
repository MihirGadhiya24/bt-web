import React from "react";
import Link from "next/link";

type BaseProps = {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "orange";
  size?: "sm" | "md" | "lg" | "full";
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isLoading?: boolean;
  className?: string;
  children?: React.ReactNode;
};

export type ButtonProps = BaseProps & {
  href?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> & 
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "onClick" | "href">;

const variantStyles = {
  primary: "bg-secondary text-white hover:brightness-110 active:scale-95 shadow-lg",
  secondary: "bg-primary text-white hover:bg-secondary active:scale-95 shadow-md",
  outline: "border-2 border-white text-white hover:bg-white hover:text-primary active:scale-95",
  ghost: "text-white hover:bg-white/10 active:scale-95",
  orange: "bg-[#FE820D] hover:bg-orange-500 text-white active:scale-95 shadow-md",
};

const sizeStyles = {
  sm: "px-4 py-2 text-sm rounded-md",
  md: "px-6 py-3 text-base rounded-lg font-semibold",
  lg: "px-8 py-4 text-lg rounded-xl font-semibold",
  full: "w-full py-4 text-base rounded-xl font-semibold",
};

const Spinner = () => (
  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
  </svg>
);

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      leftIcon,
      rightIcon,
      isLoading = false,
      href,
      className = "",
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseClasses = "inline-flex items-center justify-center transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none";
    const computedClasses = [
      baseClasses,
      variantStyles[variant],
      sizeStyles[size],
      className
    ].filter(Boolean).join(" ");

    const content = (
      <>
        {isLoading && <Spinner />}
        {!isLoading && leftIcon && <span className="mr-2 inline-flex">{leftIcon}</span>}
        {children}
        {!isLoading && rightIcon && <span className="ml-2 inline-flex">{rightIcon}</span>}
      </>
    );

    if (href) {
      return (
        <Link
          href={href}
          className={computedClasses}
          ref={ref as React.Ref<HTMLAnchorElement>}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        className={computedClasses}
        disabled={disabled || isLoading}
        ref={ref as React.Ref<HTMLButtonElement>}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";
