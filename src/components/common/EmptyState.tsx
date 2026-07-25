import type { IconType } from "react-icons";
import { HiOutlineDocumentMagnifyingGlass } from "react-icons/hi2";

import { cn } from "@/utils/cn";

interface EmptyStateProps {
    title: string;
    description: string;
    icon?: IconType;
    className?: string;
}

export function EmptyState({
    title,
    description,
    icon: Icon = HiOutlineDocumentMagnifyingGlass,
    className,
}: EmptyStateProps) {
    return (
        <div
            className={cn(
                "surface-card flex min-h-72 flex-col items-center justify-center px-6 py-12 text-center",
                className,
            )}
        >
            <span className="bg-aidest-surface-alt text-aidest-blue grid size-14 place-items-center rounded-2xl">
                <Icon className="size-7" aria-hidden="true" />
            </span>
            <h3 className="text-aidest-navy mt-5 font-display text-xl font-extrabold">
                {title}
            </h3>
            <p className="text-aidest-muted mt-3 max-w-lg leading-7">{description}</p>
        </div>
    );
}
