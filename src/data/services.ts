import {
    HiOutlineChartBarSquare,
    HiOutlineClipboardDocumentCheck,
    HiOutlineComputerDesktop,
    HiOutlineHeart,
} from "react-icons/hi2";

import type { Service } from "@/types/service";

export const services: Service[] = [
    {
        slug: "project-programme-management",
        title: "Project & Programme Management",
        shortTitle: "Project Management",
        summary:
            "End-to-end advisory support for programmes that require stronger planning, coordination, accountability, and measurable delivery.",
        description:
            "We help organisations design, implement, monitor, and strengthen projects and programmes intended to deliver meaningful and sustainable results.",
        overview:
            "Aidest supports organisations throughout the project and programme lifecycle, from early-stage concept development and planning to implementation, monitoring, evaluation, learning, and institutional handover. Our approach brings structure to complex assignments by clarifying objectives, responsibilities, timelines, risks, reporting requirements, and decision-making processes. We work with leadership teams, programme managers, implementation partners, and stakeholders to improve delivery discipline and strengthen the systems required for sustained performance.",
        icon: HiOutlineClipboardDocumentCheck,
        image: "/images/services/project-programme-management.webp",
        capabilities: [
            "Project and programme design",
            "Implementation planning and coordination",
            "Monitoring, evaluation, accountability, and learning",
            "Results frameworks and performance indicators",
            "Risk and issue management",
            "Stakeholder mapping and engagement",
            "Programme governance and reporting systems",
            "Capacity building for project teams",
        ],
        outcomes: [
            "Clearer programme objectives and responsibilities",
            "Stronger implementation discipline",
            "Improved visibility of progress and risks",
            "More consistent monitoring and reporting",
            "Better coordination between stakeholders",
            "Improved use of evidence in decision-making",
            "More sustainable programme outcomes",
        ],
        challenges: [
            "Projects that struggle to meet timelines or targets",
            "Fragmented implementation responsibilities",
            "Weak monitoring and reporting systems",
            "Limited visibility of programme risks",
            "Poor coordination between teams and partners",
            "Inadequate learning from implementation experience",
        ],
        audiences: [
            "Government institutions",
            "Non-governmental organisations",
            "Development partners",
            "Healthcare organisations",
            "Private-sector enterprises",
            "Community-based programmes",
        ],
        process: [
            {
                title: "Discover",
                description:
                    "Understand the programme context, objectives, stakeholders, constraints, and existing delivery systems.",
            },
            {
                title: "Diagnose",
                description:
                    "Assess planning, governance, implementation, reporting, risks, and performance gaps.",
            },
            {
                title: "Design",
                description:
                    "Develop the delivery framework, work plans, indicators, governance routines, and practical tools.",
            },
            {
                title: "Deliver",
                description:
                    "Support implementation, coordination, stakeholder engagement, and programme management routines.",
            },
            {
                title: "Measure",
                description:
                    "Track progress, evaluate performance, identify lessons, and support corrective action.",
            },
            {
                title: "Strengthen",
                description:
                    "Build internal capability and institutionalise systems that continue beyond the engagement.",
            },
        ],
        featured: true,
    },
    {
        slug: "procurement-supply-chain",
        title: "Procurement & Supply Chain Advisory",
        shortTitle: "Procurement Advisory",
        summary:
            "Practical procurement and supply-chain solutions built around transparency, efficiency, value, and organisational resilience.",
        description:
            "We support organisations to strengthen procurement governance, sourcing, supplier management, contract performance, and supply-chain resilience.",
        overview:
            "Aidest helps organisations improve the full procurement and supply-chain cycle, from planning and market assessment to sourcing, evaluation, contracting, supplier performance, inventory coordination, and risk management. We combine governance, operational improvement, and practical implementation support to help institutions reduce inefficiencies, improve transparency, and make better-informed purchasing decisions.",
        icon: HiOutlineChartBarSquare,
        image: "/images/services/procurement-supply-chain.webp",
        capabilities: [
            "Procurement planning and needs assessment",
            "Market and supplier assessment",
            "Supplier prequalification and evaluation",
            "Tender and sourcing process support",
            "Procurement policy and procedure development",
            "Contract and supplier-performance management",
            "Supply-chain risk assessment",
            "Inventory and logistics process improvement",
        ],
        outcomes: [
            "More transparent procurement decisions",
            "Improved supplier quality and performance",
            "Stronger procurement documentation",
            "Reduced purchasing delays and inefficiencies",
            "Better value from organisational resources",
            "Improved contract oversight",
            "Greater resilience against supply-chain risks",
        ],
        challenges: [
            "Delayed or uncoordinated procurement processes",
            "Inconsistent supplier evaluation",
            "Weak procurement documentation",
            "Limited contract-performance monitoring",
            "Poor coordination between user departments and procurement teams",
            "Exposure to supplier and supply-chain risks",
        ],
        audiences: [
            "Public institutions",
            "Healthcare organisations",
            "NGOs and development organisations",
            "Educational institutions",
            "Private enterprises",
            "Project implementation units",
        ],
        process: [
            {
                title: "Assess",
                description:
                    "Review existing procurement workflows, policies, responsibilities, suppliers, and operational constraints.",
            },
            {
                title: "Map",
                description:
                    "Identify bottlenecks, governance gaps, risks, duplication, and opportunities for improvement.",
            },
            {
                title: "Redesign",
                description:
                    "Develop clearer processes, controls, evaluation tools, templates, and supplier-management systems.",
            },
            {
                title: "Implement",
                description:
                    "Support rollout, team orientation, sourcing activities, and process adoption.",
            },
            {
                title: "Monitor",
                description:
                    "Track procurement performance, supplier delivery, compliance, and contract outcomes.",
            },
            {
                title: "Improve",
                description:
                    "Use performance information to strengthen procurement and supply-chain resilience continuously.",
            },
        ],
        featured: true,
    },
    {
        slug: "digital-transformation",
        title: "Digital Transformation & Technology",
        shortTitle: "Digital Transformation",
        summary:
            "Human-centred digital systems that simplify work, improve access to information, and strengthen organisational decisions.",
        description:
            "We help organisations assess, design, and adopt practical technology solutions aligned with their institutional priorities and operating realities.",
        overview:
            "Aidest supports organisations to move from fragmented, manual, or inefficient processes towards more connected and practical digital systems. We begin with organisational needs rather than technology alone. Our work may include digital-readiness assessments, process mapping, system requirements, workflow redesign, technology selection, data governance, adoption planning, and implementation support.",
        icon: HiOutlineComputerDesktop,
        image: "/images/services/digital-transformation.webp",
        capabilities: [
            "Digital-readiness assessments",
            "Digital strategy and transformation roadmaps",
            "Business-process mapping and redesign",
            "Technology needs assessment",
            "System requirements and solution planning",
            "Data-management and reporting frameworks",
            "Technology-selection support",
            "User adoption and digital-capacity building",
        ],
        outcomes: [
            "Simplified organisational workflows",
            "Reduced duplication and manual effort",
            "Improved access to accurate information",
            "Stronger reporting and management visibility",
            "Better alignment between technology and institutional priorities",
            "Improved user adoption",
            "Greater organisational digital readiness",
        ],
        challenges: [
            "Overreliance on spreadsheets and paper processes",
            "Disconnected systems and records",
            "Slow approvals and information flows",
            "Limited visibility of organisational performance",
            "Technology investments that do not meet user needs",
            "Weak digital adoption among staff",
        ],
        audiences: [
            "Public-sector institutions",
            "Healthcare organisations",
            "Development organisations",
            "Educational institutions",
            "Private enterprises",
            "Growing service-based organisations",
        ],
        process: [
            {
                title: "Understand",
                description:
                    "Review organisational objectives, users, workflows, existing systems, and information requirements.",
            },
            {
                title: "Assess",
                description:
                    "Evaluate digital maturity, process gaps, technology limitations, and adoption barriers.",
            },
            {
                title: "Design",
                description:
                    "Define future workflows, solution requirements, data standards, and a realistic transformation roadmap.",
            },
            {
                title: "Select",
                description:
                    "Support solution evaluation and technology selection based on usability, sustainability, and institutional fit.",
            },
            {
                title: "Adopt",
                description:
                    "Support implementation, communication, user orientation, testing, and change management.",
            },
            {
                title: "Optimise",
                description:
                    "Review system performance and improve workflows, reporting, governance, and user experience.",
            },
        ],
        featured: true,
    },
    {
        slug: "healthcare-systems-advisory",
        title: "Healthcare Systems Advisory",
        shortTitle: "Healthcare Advisory",
        summary:
            "Strategic and operational advisory support for stronger health programmes, institutions, systems, and service delivery.",
        description:
            "We work with healthcare and development organisations to improve programme performance, operational systems, service delivery, and evidence-informed decision-making.",
        overview:
            "Aidest provides healthcare advisory support to organisations seeking to strengthen health programmes, institutional operations, service-delivery systems, and management decisions. Our approach combines programme management, systems analysis, operational improvement, monitoring, data use, and institutional capacity strengthening within the realities of healthcare delivery.",
        icon: HiOutlineHeart,
        image: "/images/services/healthcare-systems-advisory.webp",
        capabilities: [
            "Health systems strengthening",
            "Healthcare programme design and management",
            "Operational and service-delivery assessments",
            "Monitoring and performance frameworks",
            "Health data review and decision support",
            "Institutional and workforce capacity strengthening",
            "Healthcare process and workflow improvement",
            "Programme sustainability planning",
        ],
        outcomes: [
            "Stronger healthcare programme delivery",
            "Improved operational visibility",
            "Better use of health and programme data",
            "Clearer service-delivery responsibilities",
            "Improved coordination between teams and stakeholders",
            "More sustainable health interventions",
            "Stronger institutional capacity",
        ],
        challenges: [
            "Health programmes with weak monitoring systems",
            "Fragmented service-delivery processes",
            "Limited use of data in operational decisions",
            "Poor coordination between programme and clinical teams",
            "Inconsistent reporting and performance review",
            "Healthcare interventions that are difficult to sustain",
        ],
        audiences: [
            "Hospitals and healthcare providers",
            "Public-health programmes",
            "Government health institutions",
            "Development organisations",
            "Health-focused NGOs",
            "Healthcare enterprises",
        ],
        process: [
            {
                title: "Review",
                description:
                    "Understand the health programme, service environment, operating model, stakeholders, and current evidence.",
            },
            {
                title: "Analyse",
                description:
                    "Identify system gaps, operational constraints, performance issues, and opportunities for improvement.",
            },
            {
                title: "Prioritise",
                description:
                    "Define practical interventions based on urgency, feasibility, institutional capacity, and expected value.",
            },
            {
                title: "Strengthen",
                description:
                    "Improve programme structures, workflows, monitoring tools, coordination, and staff capability.",
            },
            {
                title: "Measure",
                description:
                    "Track performance, interpret data, identify service gaps, and support management decisions.",
            },
            {
                title: "Sustain",
                description:
                    "Embed routines, skills, responsibilities, and systems that can be maintained internally.",
            },
        ],
        featured: true,
    },
];
