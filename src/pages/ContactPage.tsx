import {
    HiArrowUpRight,
    HiCheck,
    HiOutlineBriefcase,
    HiOutlineChatBubbleLeftRight,
    HiOutlineClock,
    HiOutlineEnvelope,
    HiOutlineMapPin,
    HiOutlinePhone,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";
import { Link } from "react-router";

import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const WHATSAPP_URL = "https://wa.me/254714686134";

const contactOptions = [
    {
        title: "WhatsApp",
        value: "+254 714 686 134",
        description: "Send a direct message for general enquiries and follow-up communication.",
        href: WHATSAPP_URL,
        icon: FaWhatsapp,
        external: true,
    },
    {
        title: "Phone",
        value: "+254 714 686 134",
        description:
            "Call during normal business hours for urgent or time-sensitive communication.",
        href: "tel:+254714686134",
        icon: HiOutlinePhone,
        external: false,
    },
    {
        title: "Email",
        value: "info@aidestconsulting.co.ke",
        description: "Use the contact form to prepare a detailed enquiry for the Aidest team.",
        href: "#contact-form",
        icon: HiOutlineEnvelope,
        external: false,
    },
];

const appropriateUses = [
    "General company enquiries",
    "Partnership and collaboration proposals",
    "Supplier and service-provider communication",
    "Media, speaking, or event enquiries",
    "Feedback and follow-up messages",
    "Requests for institutional information",
];

export default function ContactPage() {
    useDocumentTitle("Contact");

    return (
        <>
            <PageHeader
                eyebrow="Contact Aidest"
                title="Start with the challenge, priority, question, or opportunity."
                description="Contact Aidest for general enquiries, partnerships, collaborations, professional communication, and organisational support."
                breadcrumbs={[{ label: "Contact" }]}
            />

            <section className="border-aidest-border border-b bg-white">
                <Container size="wide" className="grid gap-6 py-10 sm:py-12 md:grid-cols-3">
                    {contactOptions.map((option) => {
                        const Icon = option.icon;

                        return (
                            <a
                                key={option.title}
                                href={option.href}
                                target={option.external ? "_blank" : undefined}
                                rel={option.external ? "noopener noreferrer" : undefined}
                                className="group border-aidest-border bg-aidest-surface hover:border-aidest-blue/25 hover:bg-aidest-surface-blue hover:shadow-soft rounded-[2rem] border p-6 transition duration-300 hover:-translate-y-1"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <span className="text-aidest-blue ring-aidest-border group-hover:bg-aidest-navy group-hover:text-aidest-lime grid size-12 place-items-center rounded-2xl bg-white shadow-sm ring-1 transition">
                                        <Icon className="size-5" aria-hidden="true" />
                                    </span>

                                    <HiArrowUpRight
                                        className="text-aidest-subtle group-hover:text-aidest-blue size-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                        aria-hidden="true"
                                    />
                                </div>

                                <p className="text-aidest-green mt-6 text-xs font-extrabold tracking-[0.14em] uppercase">
                                    {option.title}
                                </p>

                                <h2 className="font-display text-aidest-navy mt-2 text-xl font-extrabold">
                                    {option.value}
                                </h2>

                                <p className="text-aidest-muted mt-3 text-sm leading-7">
                                    {option.description}
                                </p>
                            </a>
                        );
                    })}
                </Container>
            </section>

            <section id="contact-form" className="section-padding scroll-mt-28 bg-white">
                <Container
                    size="wide"
                    className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)] lg:gap-16"
                >
                    <div className="lg:sticky lg:top-32">
                        <span className="eyebrow">Get in touch</span>

                        <h2 className="font-display text-aidest-navy mt-5 text-4xl font-extrabold tracking-[-0.045em] text-balance sm:text-5xl">
                            Tell us how Aidest can support or respond to you.
                        </h2>

                        <p className="text-aidest-muted mt-6 text-lg leading-8">
                            Use this form for general enquiries, collaborations, supplier
                            communication, media enquiries, feedback, and other professional
                            messages.
                        </p>

                        <div className="border-aidest-border bg-aidest-surface mt-9 rounded-[2rem] border p-6 sm:p-7">
                            <p className="text-aidest-green text-xs font-extrabold tracking-[0.14em] uppercase">
                                This form is suitable for
                            </p>

                            <ul className="mt-5 space-y-4">
                                {appropriateUses.map((item) => (
                                    <li
                                        key={item}
                                        className="text-aidest-ink flex items-start gap-3 text-sm leading-6"
                                    >
                                        <span className="bg-aidest-surface-green text-aidest-green mt-0.5 grid size-5 shrink-0 place-items-center rounded-full">
                                            <HiCheck className="size-3.5" aria-hidden="true" />
                                        </span>

                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-aidest-navy shadow-soft mt-6 rounded-[2rem] p-6 text-white sm:p-7">
                            <div className="flex items-center gap-3">
                                <span className="text-aidest-lime grid size-10 place-items-center rounded-xl bg-white/10">
                                    <HiOutlineBriefcase className="size-5" aria-hidden="true" />
                                </span>

                                <p className="font-display text-lg font-extrabold">
                                    Requesting consulting support?
                                </p>
                            </div>

                            <p className="mt-4 leading-7 text-white/65">
                                Use the consultation request page when you have a specific
                                assignment, organisational challenge, programme, or advisory need.
                            </p>

                            <Link
                                to="/consultation"
                                className="group text-aidest-lime mt-6 inline-flex items-center gap-2 font-extrabold"
                            >
                                Request a consultation
                                <HiArrowUpRight
                                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    aria-hidden="true"
                                />
                            </Link>
                        </div>
                    </div>

                    <ContactForm />
                </Container>
            </section>

            <section className="border-aidest-border bg-aidest-surface border-t">
                <Container size="wide" className="grid gap-8 py-12 md:grid-cols-3">
                    <div className="flex items-start gap-4">
                        <span className="text-aidest-blue ring-aidest-border grid size-11 shrink-0 place-items-center rounded-2xl bg-white shadow-sm ring-1">
                            <HiOutlineClock className="size-5" aria-hidden="true" />
                        </span>

                        <div>
                            <h2 className="font-display text-aidest-navy text-lg font-extrabold">
                                Response times
                            </h2>

                            <p className="text-aidest-muted mt-2 text-sm leading-6">
                                Aidest reviews enquiries and responds according to urgency,
                                relevance, and available information.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <span className="text-aidest-blue ring-aidest-border grid size-11 shrink-0 place-items-center rounded-2xl bg-white shadow-sm ring-1">
                            <HiOutlineMapPin className="size-5" aria-hidden="true" />
                        </span>

                        <div>
                            <h2 className="font-display text-aidest-navy text-lg font-extrabold">
                                Geographic reach
                            </h2>

                            <p className="text-aidest-muted mt-2 text-sm leading-6">
                                Aidest supports organisations in Kenya and can engage clients and
                                partners across Africa.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <span className="text-aidest-blue ring-aidest-border grid size-11 shrink-0 place-items-center rounded-2xl bg-white shadow-sm ring-1">
                            <HiOutlineChatBubbleLeftRight className="size-5" aria-hidden="true" />
                        </span>

                        <div>
                            <h2 className="font-display text-aidest-navy text-lg font-extrabold">
                                Clear communication
                            </h2>

                            <p className="text-aidest-muted mt-2 text-sm leading-6">
                                Include sufficient context so the enquiry can be directed and
                                answered appropriately.
                            </p>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
}
