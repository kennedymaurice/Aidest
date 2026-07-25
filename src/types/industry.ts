import type { IconType } from "react-icons";

export interface IndustryFocusArea {
    title: string;
    description: string;
}

export interface Industry {
    slug: string;
    title: string;
    shortTitle: string;
    summary: string;
    description: string;
    overview: string;
    icon: IconType;
    image: string;
    priorities: string[];
    challenges: string[];
    solutions: string[];
    focusAreas: IndustryFocusArea[];
    suitableServices: string[];
    featured?: boolean;
}
