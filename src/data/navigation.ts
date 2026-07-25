export interface NavigationItem {
    label: string;
    href: string;
    children?: NavigationItem[];
}

export const navigation: NavigationItem[] = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    {
        label: "Services",
        href: "/services",
        children: [
            {
                label: "Project & Programme Management",
                href: "/services/project-programme-management",
            },
            {
                label: "Procurement & Supply Chain",
                href: "/services/procurement-supply-chain",
            },
            {
                label: "Digital Transformation",
                href: "/services/digital-transformation",
            },
            {
                label: "Healthcare Systems Advisory",
                href: "/services/healthcare-systems-advisory",
            },
        ],
    },
    {
        label: "Industries",
        href: "/industries",
        children: [
            {
                label: "Government & Public Institutions",
                href: "/industries/government-public-institutions",
            },
            {
                label: "NGOs & Development Organisations",
                href: "/industries/ngos-development-organisations",
            },
            {
                label: "Healthcare Organisations",
                href: "/industries/healthcare-organisations",
            },
            {
                label: "Private Enterprises",
                href: "/industries/private-enterprises",
            },
        ],
    },
    { label: "Impact", href: "/impact" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
];
