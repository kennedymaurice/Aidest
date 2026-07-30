import { useEffect, useState } from "react";
import type { IconType } from "react-icons";
import {
    HiArrowRight,
    HiArrowUp,
    HiArrowUpRight,
    HiOutlineChatBubbleLeftRight,
    HiOutlineEnvelope,
    HiOutlineMapPin,
    HiOutlinePhone,
} from "react-icons/hi2";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { Link } from "react-router";

import { Container } from "@/components/common/Container";
import { Logo } from "@/components/common/Logo";
import { industries } from "@/data/industries";
import { services } from "@/data/services";

const EMAIL_ADDRESS = "info@aidestconsulting.co.ke";
const PHONE_DISPLAY = "+254 714 686 134";
const PHONE_NUMBER = "+254714686134";
const WHATSAPP_URL = "https://wa.me/254714686134";

const companyLinks = [
    { label: "About Us", href: "/about" },
    { label: "Leadership", href: "/team" },
    { label: "Our Impact", href: "/impact" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
];

const utilityLinks = [
    { label: "Request a consultation", href: "/consultation" },
    { label: "Privacy policy", href: "/privacy-policy" },
    { label: "Terms of use", href: "/terms-of-use" },
];

interface SocialLink {
    label: string;
    href?: string;
    icon: IconType;
}

const socialLinks: SocialLink[] = [
    {
        label: "LinkedIn",
        href: "",
        icon: FaLinkedinIn,
    },
    {
        label: "Facebook",
        href: "",
        icon: FaFacebookF,
    },
    {
        label: "X",
        href: "",
        icon: FaXTwitter,
    },
    {
        label: "YouTube",
        href: "",
        icon: FaYoutube,
    },
];

export function Footer() {
    const currentYear = new Date().getFullYear();

    const activeSocialLinks = socialLinks.filter(
        (social): social is SocialLink & { href: string } =>
            Boolean(social.href && social.href !== "#"),
    );

    return (
        <footer className="bg-aidest-navy relative overflow-hidden text-white">
            <div
                aria-hidden="true"
                className="from-aidest-green via-aidest-blue to-aidest-teal absolute inset-x-0 top-0 h-1 bg-gradient-to-r"
            />

            <div
                aria-hidden="true"
                className="bg-aidest-blue/15 absolute -top-40 -left-40 size-[32rem] rounded-full blur-[110px]"
            />

            <div
                aria-hidden="true"
                className="bg-aidest-green/10 absolute right-[-12rem] bottom-20 size-[34rem] rounded-full blur-[120px]"
            />

            <div aria-hidden="true" className="bg-aidest-grid absolute inset-0 opacity-[0.08]" />

            <FooterConsultationBanner />

            <Container size="wide" className="relative py-14 sm:py-16 lg:py-20">
                <div className="grid gap-14 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1.75fr)] xl:gap-20">
                    <div className="max-w-xl">
                        <div className="shadow-soft inline-flex rounded-2xl bg-white px-4 py-3">
                            <Logo imageClassName="w-[220px] sm:w-[250px]" />
                        </div>

                        <p className="mt-7 max-w-lg text-base leading-8 text-white/65">
                            Aidest Consulting Group Limited is a multidisciplinary, founder-led
                            consultancy helping organisations strengthen projects, procurement,
                            digital systems, healthcare programmes, and institutional performance.
                        </p>

                        <address className="mt-8 grid gap-4 not-italic">
                            <FooterContactLink
                                label="Email"
                                value={EMAIL_ADDRESS}
                                href={`mailto:${EMAIL_ADDRESS}`}
                                icon={HiOutlineEnvelope}
                            />

                            <FooterContactLink
                                label="Phone"
                                value={PHONE_DISPLAY}
                                href={`tel:${PHONE_NUMBER}`}
                                icon={HiOutlinePhone}
                            />

                            <FooterContactItem
                                label="Location"
                                value="Kenya · Supporting organisations across Africa"
                                icon={HiOutlineMapPin}
                            />
                        </address>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#25D366] px-5 text-sm font-extrabold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#1fb95a]"
                            >
                                <FaWhatsapp className="size-5" aria-hidden="true" />
                                WhatsApp Us
                                <HiArrowUpRight
                                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    aria-hidden="true"
                                />
                            </a>

                            <Link
                                to="/contact"
                                className="inline-flex min-h-12 items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-5 text-sm font-extrabold text-white transition hover:border-white/25 hover:bg-white/[0.1]"
                            >
                                Contact us
                            </Link>
                        </div>

                        {activeSocialLinks.length > 0 && (
                            <div className="mt-8">
                                <p className="text-xs font-extrabold tracking-[0.14em] text-white/40 uppercase">
                                    Follow Aidest
                                </p>

                                <div className="mt-4 flex flex-wrap gap-3">
                                    {activeSocialLinks.map((social) => {
                                        const Icon = social.icon;

                                        return (
                                            <a
                                                key={social.label}
                                                href={social.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`Follow Aidest on ${social.label}`}
                                                className="hover:border-aidest-lime/40 hover:bg-aidest-lime hover:text-aidest-navy grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white/65 transition-all duration-300 hover:-translate-y-0.5"
                                            >
                                                <Icon className="size-4" aria-hidden="true" />
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>

                    <nav
                        aria-label="Footer navigation"
                        className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        <FooterColumn title="Company">
                            {companyLinks.map((item) => (
                                <FooterLink key={item.href} to={item.href}>
                                    {item.label}
                                </FooterLink>
                            ))}
                        </FooterColumn>
                        <FooterColumn title="Services">
                            {services.map((service) => (
                                <FooterLink key={service.slug} to={`/services/${service.slug}`}>
                                    {service.shortTitle}
                                </FooterLink>
                            ))}
                        </FooterColumn>

                        <div className="grid gap-10">
                            <FooterColumn title="Industries">
                                {industries.map((industry) => (
                                    <FooterLink
                                        key={industry.slug}
                                        to={`/industries/${industry.slug}`}
                                    >
                                        {industry.shortTitle ?? industry.title}
                                    </FooterLink>
                                ))}
                            </FooterColumn>

                            <FooterColumn title="Resources">
                                {utilityLinks.map((item) => (
                                    <FooterLink key={item.href} to={item.href}>
                                        {item.label}
                                    </FooterLink>
                                ))}
                            </FooterColumn>
                        </div>
                    </nav>
                </div>
            </Container>

            <FooterBottomBar currentYear={currentYear} />
            <BackToTopButton />
        </footer>
    );
}

function BackToTopButton() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsVisible(window.scrollY > 300);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const handleClick = () => {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth",
        });
    };

    return (
        <button
            type="button"
            onClick={handleClick}
            aria-label="Back to the top of the page"
            title="Back to top"
            className={`bg-aidest-navy text-aidest-lime shadow-card hover:bg-aidest-lime hover:text-aidest-navy focus-visible:outline-aidest-lime fixed right-5 bottom-5 z-50 grid size-12 place-items-center rounded-full border border-white/20 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 sm:right-7 sm:bottom-7 sm:size-[3.25rem] ${
                isVisible
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-4 opacity-0"
            }`}
        >
            <HiArrowUp className="size-5" aria-hidden="true" />
        </button>
    );
}

function FooterConsultationBanner() {
    return (
        <div className="relative border-b border-white/10 pt-1">
            <Container size="wide" className="relative py-8 sm:py-10">
                <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.07] px-6 py-7 backdrop-blur-sm sm:px-8 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-10 lg:py-9">
                    <div
                        aria-hidden="true"
                        className="bg-aidest-lime/10 absolute -top-24 right-0 size-64 rounded-full blur-3xl"
                    />

                    <div className="relative flex max-w-3xl items-start gap-5">
                        <span className="text-aidest-lime hidden size-13 shrink-0 place-items-center rounded-2xl bg-white/10 sm:grid">
                            <HiOutlineChatBubbleLeftRight className="size-6" aria-hidden="true" />
                        </span>

                        <div>
                            <p className="text-aidest-lime text-xs font-extrabold tracking-[0.15em] uppercase">
                                Have an organisational priority?
                            </p>

                            <h2 className="font-display mt-3 text-2xl font-extrabold tracking-[-0.035em] text-balance sm:text-3xl">
                                Start with a focused conversation about the challenge and the
                                outcome you need.
                            </h2>

                            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/60 sm:text-base">
                                Share the context, timeline, and support required so Aidest can
                                recommend an appropriate next step.
                            </p>
                        </div>
                    </div>

                    <Link
                        to="/consultation"
                        className="group bg-aidest-lime text-aidest-navy shadow-soft relative mt-6 inline-flex min-h-13 shrink-0 items-center justify-center gap-3 rounded-full px-6 font-extrabold transition duration-300 hover:-translate-y-0.5 hover:bg-white lg:mt-0"
                    >
                        Request a consultation
                        <HiArrowRight
                            className="size-5 transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                        />
                    </Link>
                </div>
            </Container>
        </div>
    );
}

interface FooterContactLinkProps {
    label: string;
    value: string;
    href: string;
    icon: IconType;
}

function FooterContactLink({ label, value, href, icon: Icon }: FooterContactLinkProps) {
    return (
        <a
            href={href}
            className="group flex items-start gap-3 text-sm text-white/65 transition hover:text-white"
        >
            <span className="text-aidest-lime grid size-10 shrink-0 place-items-center rounded-xl bg-white/[0.07] ring-1 ring-white/10 transition group-hover:bg-white/[0.12]">
                <Icon className="size-5" aria-hidden="true" />
            </span>

            <span>
                <span className="block text-xs font-extrabold tracking-[0.12em] text-white/40 uppercase">
                    {label}
                </span>

                <span className="mt-1 block">{value}</span>
            </span>
        </a>
    );
}

interface FooterContactItemProps {
    label: string;
    value: string;
    icon: IconType;
}

function FooterContactItem({ label, value, icon: Icon }: FooterContactItemProps) {
    return (
        <div className="flex items-start gap-3 text-sm text-white/65">
            <span className="text-aidest-lime grid size-10 shrink-0 place-items-center rounded-xl bg-white/[0.07] ring-1 ring-white/10">
                <Icon className="size-5" aria-hidden="true" />
            </span>

            <span>
                <span className="block text-xs font-extrabold tracking-[0.12em] text-white/40 uppercase">
                    {label}
                </span>

                <span className="mt-1 block">{value}</span>
            </span>
        </div>
    );
}

interface FooterColumnProps {
    title: string;
    children: React.ReactNode;
}

function FooterColumn({ title, children }: FooterColumnProps) {
    return (
        <section>
            <h2 className="font-display flex items-center gap-3 text-sm font-extrabold tracking-[0.14em] text-white uppercase">
                <span className="from-aidest-green to-aidest-blue h-0.5 w-7 rounded-full bg-gradient-to-r" />
                {title}
            </h2>

            <ul className="mt-6 space-y-3.5">{children}</ul>
        </section>
    );
}

interface FooterLinkProps {
    to: string;
    children: React.ReactNode;
}

function FooterLink({ to, children }: FooterLinkProps) {
    return (
        <li>
            <Link
                to={to}
                className="group inline-flex items-start gap-2 text-sm leading-6 text-white/60 transition duration-300 hover:translate-x-1 hover:text-white"
            >
                <span className="bg-aidest-green group-hover:bg-aidest-lime mt-[0.62rem] size-1 shrink-0 rounded-full opacity-70 transition group-hover:opacity-100" />

                <span>{children}</span>
            </Link>
        </li>
    );
}

interface FooterBottomBarProps {
    currentYear: number;
}

function FooterBottomBar({ currentYear }: FooterBottomBarProps) {
    return (
        <div className="bg-aidest-navy-deep/65 relative border-t border-white/10">
            <Container
                size="wide"
                className="flex flex-col gap-5 py-6 text-sm text-white/45 lg:flex-row lg:items-center lg:justify-between"
            >
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
                    <p>© {currentYear} Aidest Consulting Group Limited. All rights reserved.</p>
                </div>

                <p>
                    Designed &amp; Developed by{" "}
                    <a
                        href="https://www.kennedymaurice.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-aidest-lime font-semibold text-white/70 transition"
                    >
                        Kennedy Maurice
                    </a>
                </p>
            </Container>
        </div>
    );
}
