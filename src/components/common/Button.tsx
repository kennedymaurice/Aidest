import type { ButtonHTMLAttributes, ReactNode } from "react";
import { HiArrowPath } from "react-icons/hi2";

import { cn } from "@/utils/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "light";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonStyleOptions {
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
    className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
    primary:
        "bg-aidest-lime text-aidest-navy shadow-soft hover:-translate-y-0.5 hover:bg-[#94cf3c]",
    secondary:
        "bg-aidest-blue text-white shadow-soft hover:-translate-y-0.5 hover:bg-aidest-navy-soft",
    outline:
        "border border-aidest-border bg-white text-aidest-navy hover:border-aidest-cyan hover:bg-aidest-surface",
    ghost: "bg-transparent text-aidest-navy hover:bg-aidest-surface-alt",
    light: "bg-white text-aidest-navy shadow-soft hover:-translate-y-0.5 hover:bg-aidest-surface",
};

const sizeClasses: Record<ButtonSize, string> = {
    sm: "min-h-10 px-4 text-sm",
    md: "min-h-12 px-5 text-sm",
    lg: "min-h-14 px-7 text-base",
};

export function buttonStyles({
    variant = "primary",
    size = "md",
    fullWidth = false,
    className,
}: ButtonStyleOptions = {}) {
    return cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-bold transition duration-300 ease-aidest",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-55",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && "w-full",
        className,
    );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonStyleOptions {
    children: ReactNode;
    loading?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
}

export function Button({
    children,
    className,
    variant = "primary",
    size = "md",
    fullWidth = false,
    loading = false,
    leftIcon,
    rightIcon,
    disabled,
    type = "button",
    ...props
}: ButtonProps) {
    return (
        <button
            type={type}
            className={buttonStyles({ variant, size, fullWidth, className })}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? <HiArrowPath className="size-5 animate-spin" aria-hidden="true" /> : leftIcon}
            <span>{children}</span>
            {!loading && rightIcon}
        </button>
    );
}
