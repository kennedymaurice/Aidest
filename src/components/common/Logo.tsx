import { Link } from "react-router";

import { cn } from "@/utils/cn";

interface LogoProps {
    className?: string;
    imageClassName?: string;
    compact?: boolean;
}

export function Logo({ className, imageClassName, compact = false }: LogoProps) {
    return (
        <Link
            to="/"
            aria-label="Aidest Consulting Group home"
            className={cn(
                "inline-flex shrink-0 items-center",
                "focus-visible:rounded-xl focus-visible:outline-offset-4",
                className,
            )}
        >
            {compact ? (
                <img
                    src="/aidest-icon.svg"
                    alt="Aidest Consulting Group"
                    className={cn("size-11 object-contain", imageClassName)}
                />
            ) : (
                <img
                    src="/aidest-logo.svg"
                    alt="Aidest Consulting Group Limited"
                    className={cn(
                        "h-auto w-[184px] object-contain object-left",
                        "sm:w-[205px] lg:w-[220px]",
                        imageClassName,
                    )}
                />
            )}
        </Link>
    );
}
