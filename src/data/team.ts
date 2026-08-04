export interface TeamCredential {
    abbreviation: string;
    label: string;
}

export interface TeamExpertise {
    title: string;
    description: string;
}

export type TeamProfileType = "featured" | "simple";

export interface TeamMember {
    slug: string;
    name: string;
    credentials?: string;
    role: string;
    image: string;
    profileType: TeamProfileType;

    shortBio?: string;
    bio?: string[];
    linkedin?: string;
    expertise?: TeamExpertise[];
    qualifications?: TeamCredential[];
    focusAreas?: string[];
}

export const team: TeamMember[] = [
    {
        slug: "ochieng-omondi",
        name: "Ochieng Omondi",
        credentials: "MBA (Supply Chain Management), MCIPS Chartered, CPSP-K, MKISM",
        role: "Founder & Lead Consultant",
        profileType: "featured",
        shortBio:
            "A procurement, supply-chain and project-management professional helping organisations strengthen systems, improve operational performance and achieve sustainable results.",
        bio: [
            "Ochieng Omondi is the Founder and Lead Consultant of Aidest Consulting Group Limited. He provides strategic and practical advisory support to organisations seeking to strengthen procurement, supply-chain management, programme delivery and institutional performance.",
            "His professional interests include strategic procurement, supplier-performance management, sustainable and green supply chains, project management, operational efficiency, compliance, performance evaluation and organisational capacity strengthening.",
            "Through Aidest, he leads client engagements and coordinates multidisciplinary expertise around the requirements of each assignment. This allows the firm to address interconnected challenges across projects, procurement, digital systems, healthcare programmes and organisational development without overstating the size of its permanent internal team.",
            "His consulting approach is grounded in integrity, evidence, collaboration and implementable solutions. He is particularly interested in helping organisations move beyond policy and strategy documents towards systems, practices and capabilities that produce measurable and sustainable value.",
        ],
        image: "/omondi-ochieng.webp",
        linkedin: "https://www.linkedin.com/in/ochieng-omondi-mba-mcips-chartered-mkism-3b749b126/",
        expertise: [
            {
                title: "Strategic procurement",
                description:
                    "Strengthening procurement planning, sourcing, governance, supplier evaluation and value creation.",
            },
            {
                title: "Supply-chain management",
                description:
                    "Improving supplier relationships, resilience, performance visibility and operational continuity.",
            },
            {
                title: "Project management",
                description:
                    "Supporting structured planning, implementation, accountability, monitoring and organisational delivery.",
            },
            {
                title: "Sustainable operations",
                description:
                    "Helping organisations integrate environmental, social and long-term value considerations into operational decisions.",
            },
        ],
        qualifications: [
            {
                abbreviation: "MBA",
                label: "Master of Business Administration (Supply Chain Management)",
            },
            {
                abbreviation: "MCIPS",
                label: "Chartered Member of the Chartered Institute of Procurement & Supply",
            },
            {
                abbreviation: "CPSP-K",
                label: "Certified Procurement and Supply Professional of Kenya",
            },
            {
                abbreviation: "MKISM",
                label: "Member of the Kenya Institute of Supplies Management",
            },
        ],
        focusAreas: [
            "Procurement governance and strategy",
            "Supplier and contract management",
            "Sustainable supply chains",
            "Project and programme delivery",
            "Operational performance",
            "Compliance and accountability",
            "Performance evaluation",
            "Institutional capacity building",
        ],
    },
    {
        slug: "mwonya-meryl-adhiambo",
        name: "Mwonya Meryl Adhiambo",
        credentials: "MBA, MKISM",
        role: "Supply Chain Analyst",
        image: "/mwonya-meryl-adhiambo.webp",
        profileType: "simple",
    },
    {
        slug: "kongere-robert-okello",
        name: "Kongere Robert Okello",
        credentials: "MBA",
        role: "Supply Chain Analyst",
        image: "/kongere-robert-okello.webp",
        profileType: "simple",
    },
];
