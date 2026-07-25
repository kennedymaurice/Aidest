import {
    HiOutlineBuildingLibrary,
    HiOutlineBuildingOffice2,
    HiOutlineGlobeEuropeAfrica,
    HiOutlineHeart,
} from "react-icons/hi2";

import type { Industry } from "@/types/industry";

export const industries: Industry[] = [
    {
        slug: "government-public-institutions",
        title: "Government & Public Institutions",
        shortTitle: "Public Institutions",
        summary:
            "Strengthening public programmes, institutional systems, accountability, and service delivery.",
        description:
            "Aidest supports government departments, agencies, public institutions, and programme units seeking stronger delivery systems, clearer accountability, and measurable public value.",
        overview:
            "Public institutions operate within complex governance, regulatory, financial, political, and stakeholder environments. Aidest helps these organisations translate policies and public priorities into practical programmes, stronger internal systems, better-managed projects, and more transparent operational processes. Our support is designed around the realities of public-sector delivery, including multi-stakeholder coordination, reporting obligations, procurement requirements, limited resources, institutional capacity gaps, and the need to demonstrate public value.",
        icon: HiOutlineBuildingLibrary,
        image: "/images/industries/government-public-institutions.webp",
        priorities: [
            "Programme delivery",
            "Institutional systems",
            "Public accountability",
            "Service improvement",
            "Procurement governance",
            "Digital transformation",
        ],
        challenges: [
            "Fragmented programme implementation across departments",
            "Weak monitoring, reporting, and accountability systems",
            "Slow or inconsistent administrative processes",
            "Limited coordination between institutions and stakeholders",
            "Procurement and contract-management inefficiencies",
            "Manual systems that restrict visibility and decision-making",
            "Difficulty translating policy priorities into operational plans",
        ],
        solutions: [
            "Project and programme design",
            "Implementation and delivery frameworks",
            "Monitoring, evaluation, and learning systems",
            "Institutional and process assessments",
            "Procurement and supply-chain strengthening",
            "Digital-readiness and workflow transformation",
            "Capacity building for public-sector teams",
            "Performance and accountability frameworks",
        ],
        focusAreas: [
            {
                title: "Public programme delivery",
                description:
                    "Improving planning, coordination, governance, implementation, monitoring, and reporting across public programmes.",
            },
            {
                title: "Institutional strengthening",
                description:
                    "Clarifying roles, improving internal systems, strengthening capacity, and supporting more consistent institutional performance.",
            },
            {
                title: "Procurement governance",
                description:
                    "Supporting transparent planning, supplier management, contract oversight, documentation, and compliance.",
            },
            {
                title: "Digital public administration",
                description:
                    "Helping institutions simplify workflows, improve information access, and strengthen digital readiness.",
            },
        ],
        suitableServices: [
            "project-programme-management",
            "procurement-supply-chain",
            "digital-transformation",
            "healthcare-systems-advisory",
        ],
        featured: true,
    },
    {
        slug: "ngos-development-organisations",
        title: "NGOs & Development Organisations",
        shortTitle: "Development Organisations",
        summary:
            "Supporting development programmes that respond to communities, funders, partners, and long-term development priorities.",
        description:
            "Aidest provides flexible consulting support to NGOs, donors, foundations, implementing partners, and development programmes operating in complex environments.",
        overview:
            "Development organisations must balance community needs, donor expectations, programme quality, financial accountability, evidence, sustainability, and operational delivery. Aidest helps NGOs and development partners design stronger interventions, improve programme management, strengthen monitoring and learning, build institutional capacity, and create systems that support credible implementation and reporting. Our approach recognises that effective development work requires both strategic clarity and practical operational systems.",
        icon: HiOutlineGlobeEuropeAfrica,
        image: "/images/industries/ngos-development-organisations.webp",
        priorities: [
            "Programme quality",
            "Monitoring and learning",
            "Donor accountability",
            "Community responsiveness",
            "Capacity strengthening",
            "Programme sustainability",
        ],
        challenges: [
            "Programme designs that do not clearly connect activities to outcomes",
            "Weak monitoring, evaluation, and learning systems",
            "Inconsistent reporting across projects and partners",
            "Limited organisational capacity for implementation",
            "Short-term interventions with weak sustainability planning",
            "Poor coordination between programme, finance, procurement, and field teams",
            "Difficulty translating evidence into programme improvement",
        ],
        solutions: [
            "Programme and project design",
            "Theory of change and results frameworks",
            "Monitoring, evaluation, accountability, and learning",
            "Implementation planning and programme coordination",
            "Institutional capacity assessments",
            "Partner and stakeholder engagement",
            "Procurement and operational strengthening",
            "Digital data and reporting systems",
        ],
        focusAreas: [
            {
                title: "Programme design",
                description:
                    "Developing coherent interventions grounded in evidence, stakeholder needs, clear outcomes, and realistic implementation plans.",
            },
            {
                title: "Monitoring and learning",
                description:
                    "Building practical systems for data collection, reporting, learning, accountability, and adaptive management.",
            },
            {
                title: "Institutional capacity",
                description:
                    "Strengthening policies, roles, workflows, staff capability, governance, and internal management systems.",
            },
            {
                title: "Sustainability and scale",
                description:
                    "Supporting organisations to build programmes and systems that remain viable beyond a single funding cycle.",
            },
        ],
        suitableServices: [
            "project-programme-management",
            "procurement-supply-chain",
            "digital-transformation",
            "healthcare-systems-advisory",
        ],
        featured: true,
    },
    {
        slug: "healthcare-organisations",
        title: "Healthcare Organisations",
        shortTitle: "Healthcare",
        summary:
            "Improving health programmes, institutions, service systems, operations, and evidence-informed decisions.",
        description:
            "Aidest provides advisory support to healthcare providers, public-health programmes, health institutions, NGOs, and organisations operating across the healthcare ecosystem.",
        overview:
            "Healthcare organisations must deliver safe, responsive, efficient, and sustainable services while managing complex operational, clinical, financial, workforce, procurement, technology, and regulatory realities. Aidest supports healthcare institutions and programmes to improve service-delivery systems, programme coordination, monitoring, data use, institutional capacity, procurement processes, and digital readiness. Our work connects healthcare objectives with stronger organisational and management systems.",
        icon: HiOutlineHeart,
        image: "/images/industries/healthcare-organisations.webp",
        priorities: [
            "Health systems",
            "Programme performance",
            "Service delivery",
            "Operational improvement",
            "Health data use",
            "Institutional capacity",
        ],
        challenges: [
            "Fragmented healthcare service workflows",
            "Weak programme monitoring and reporting",
            "Limited use of data in management decisions",
            "Poor coordination between clinical, administrative, and programme teams",
            "Procurement and supply-chain constraints",
            "Workforce and institutional capacity gaps",
            "Technology systems that do not match service-delivery needs",
        ],
        solutions: [
            "Health programme design and management",
            "Healthcare operational assessments",
            "Service-delivery workflow improvement",
            "Monitoring and performance frameworks",
            "Health data review and decision support",
            "Healthcare procurement and supply-chain advisory",
            "Institutional and workforce capacity strengthening",
            "Digital transformation for health institutions",
        ],
        focusAreas: [
            {
                title: "Health programme performance",
                description:
                    "Improving planning, monitoring, coordination, reporting, learning, and sustainability across healthcare programmes.",
            },
            {
                title: "Operational systems",
                description:
                    "Reviewing workflows, responsibilities, service processes, and institutional systems that affect healthcare delivery.",
            },
            {
                title: "Data and decision-making",
                description:
                    "Helping healthcare organisations translate programme and service data into practical management action.",
            },
            {
                title: "Institutional capacity",
                description:
                    "Strengthening staff capability, governance routines, management systems, and organisational resilience.",
            },
        ],
        suitableServices: [
            "healthcare-systems-advisory",
            "project-programme-management",
            "procurement-supply-chain",
            "digital-transformation",
        ],
        featured: true,
    },
    {
        slug: "private-enterprises",
        title: "Private Enterprises",
        shortTitle: "Private Enterprises",
        summary:
            "Building efficient systems, stronger execution, digital readiness, and sustainable organisational growth.",
        description:
            "Aidest supports enterprises navigating growth, operational change, procurement complexity, digital transformation, and institutional development.",
        overview:
            "Growing enterprises often outpace the systems, roles, processes, and technologies that once supported them. Aidest helps private organisations improve operational discipline, clarify organisational structures, strengthen procurement, adopt appropriate technology, manage strategic projects, and create stronger foundations for sustainable expansion. Our support is practical, proportionate, and aligned with business realities.",
        icon: HiOutlineBuildingOffice2,
        image: "/images/industries/private-enterprises.webp",
        priorities: [
            "Operational efficiency",
            "Digital readiness",
            "Procurement performance",
            "Institutional growth",
            "Management visibility",
            "Sustainable execution",
        ],
        challenges: [
            "Rapid growth without corresponding systems and controls",
            "Dependence on manual or informal processes",
            "Weak visibility of operational performance",
            "Unstructured procurement and supplier management",
            "Overlapping roles and unclear responsibilities",
            "Technology investments that do not solve operational needs",
            "Projects that lack disciplined planning and monitoring",
        ],
        solutions: [
            "Operational and institutional assessments",
            "Project and transformation management",
            "Procurement and supplier-management systems",
            "Digital-readiness and process redesign",
            "Performance and reporting frameworks",
            "Organisational role clarification",
            "Standard operating procedures",
            "Capacity building and implementation support",
        ],
        focusAreas: [
            {
                title: "Operational excellence",
                description:
                    "Improving workflows, responsibilities, controls, coordination, and management visibility.",
            },
            {
                title: "Growth readiness",
                description:
                    "Building organisational systems and capabilities that can support sustainable expansion.",
            },
            {
                title: "Digital transformation",
                description:
                    "Aligning technology investments with actual business processes, user needs, and strategic priorities.",
            },
            {
                title: "Procurement performance",
                description:
                    "Strengthening sourcing, supplier evaluation, contract management, documentation, and value creation.",
            },
        ],
        suitableServices: [
            "digital-transformation",
            "procurement-supply-chain",
            "project-programme-management",
        ],
        featured: true,
    },
];
