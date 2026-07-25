import { cn } from "@/utils/cn";

interface SectionHeaderProps {
    eyebrow?: string;
    title: string;
    description?: string;
    align?: "left" | "center";
    inverted?: boolean;
    className?: string;
}

export function SectionHeader({
    eyebrow,
    title,
    description,
    align = "left",
    inverted = false,
    className,
}: SectionHeaderProps) {
    return (
        <div
            className={cn(
                "max-w-3xl",
                align === "center" && "mx-auto text-center",
                className,
            )}
        >
            {eyebrow && (
                <span className={cn("eyebrow", inverted && "text-aidest-lime")}>{eyebrow}</span>
            )}
            <h2
                className={cn(
                    "mt-4 text-balance font-display text-3xl font-extrabold tracking-[-0.045em] sm:text-4xl lg:text-5xl",
                    inverted ? "text-white" : "text-aidest-navy",
                )}
            >
                {title}
            </h2>
            {description && (
                <p
                    className={cn(
                        "mt-5 text-pretty text-base leading-8 sm:text-lg",
                        inverted ? "text-white/70" : "text-aidest-muted",
                    )}
                >
                    {description}
                </p>
            )}
        </div>
    );
}
