import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

import { cn } from "@/utils/cn";

type ContainerSize = "default" | "wide" | "narrow" | "full";

interface ContainerProps<T extends ElementType = "div"> {
    as?: T;
    children: ReactNode;
    className?: string;
    size?: ContainerSize;
}

const sizeClasses: Record<ContainerSize, string> = {
    default: "max-w-7xl",
    wide: "max-w-8xl",
    narrow: "max-w-reading",
    full: "max-w-none",
};

export function Container<T extends ElementType = "div">({
    as,
    children,
    className,
    size = "wide",
    ...props
}: ContainerProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof ContainerProps<T>>) {
    const Component = as ?? "div";

    return (
        <Component
            className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", sizeClasses[size], className)}
            {...props}
        >
            {children}
        </Component>
    );
}
