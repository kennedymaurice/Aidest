import type { IconType } from "react-icons";

export interface ServiceProcessStep {
    title: string;
    description: string;
}

export interface Service {
    slug: string;
    title: string;
    shortTitle: string;
    summary: string;
    description: string;
    overview: string;
    icon: IconType;
    image: string;
    capabilities: string[];
    outcomes: string[];
    challenges: string[];
    audiences: string[];
    process: ServiceProcessStep[];
    featured?: boolean;
}
