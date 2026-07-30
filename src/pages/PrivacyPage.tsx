import type { IconType } from "react-icons";
import {
    HiArrowUpRight,
    HiOutlineDocumentText,
    HiOutlineEnvelope,
    HiOutlineLockClosed,
    HiOutlineScale,
    HiOutlineShieldCheck,
} from "react-icons/hi2";
import { Link } from "react-router";

import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const EFFECTIVE_DATE = "25 July 2026";
const PRIVACY_EMAIL = "info@aidestconsulting.co.ke";

const sections = [
    { id: "introduction", label: "Introduction" },
    { id: "scope", label: "Scope of this Policy" },
    { id: "controller", label: "Who Controls Your Data" },
    { id: "data-collected", label: "Personal Data We Collect" },
    { id: "collection-methods", label: "How We Collect Data" },
    { id: "purposes", label: "How We Use Personal Data" },
    { id: "lawful-bases", label: "Lawful Bases for Processing" },
    { id: "consultation-data", label: "Consultation Requests" },
    { id: "contact-data", label: "General Enquiries" },
    { id: "career-data", label: "Careers and Associates" },
    { id: "technical-data", label: "Technical and Usage Data" },
    { id: "cookies", label: "Cookies and Similar Technologies" },
    { id: "sharing", label: "Sharing Personal Data" },
    { id: "processors", label: "Service Providers" },
    { id: "cross-border", label: "Cross-Border Processing" },
    { id: "retention", label: "Data Retention" },
    { id: "security", label: "Data Security" },
    { id: "rights", label: "Your Data-Protection Rights" },
    { id: "rights-requests", label: "Exercising Your Rights" },
    { id: "marketing", label: "Marketing Communications" },
    { id: "children", label: "Children’s Privacy" },
    { id: "third-party-links", label: "Third-Party Links" },
    { id: "automated-decisions", label: "Automated Decision-Making" },
    { id: "breaches", label: "Personal-Data Breaches" },
    { id: "changes", label: "Changes to this Policy" },
    { id: "complaints", label: "Questions and Complaints" },
];

export default function PrivacyPage() {
    useDocumentTitle("Privacy Policy");

    return (
        <>
            <PageHeader
                eyebrow="Legal"
                title="Privacy Policy"
                description="This Policy explains how Aidest Consulting Group Limited collects, uses, stores, shares, and protects personal information."
                breadcrumbs={[{ label: "Privacy Policy" }]}
            />

            <section className="border-aidest-border border-b bg-white">
                <Container size="wide" className="py-8 sm:py-10">
                    <div className="grid gap-5 md:grid-cols-3">
                        <PrivacySummaryCard
                            label="Effective date"
                            value={EFFECTIVE_DATE}
                            icon={HiOutlineDocumentText}
                        />

                        <PrivacySummaryCard
                            label="Primary jurisdiction"
                            value="Republic of Kenya"
                            icon={HiOutlineScale}
                        />

                        <PrivacySummaryCard
                            label="Privacy enquiries"
                            value={PRIVACY_EMAIL}
                            icon={HiOutlineEnvelope}
                        />
                    </div>
                </Container>
            </section>

            <section className="section-padding bg-white">
                <Container
                    size="wide"
                    className="grid items-start gap-10 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-16"
                >
                    <aside className="lg:sticky lg:top-28">
                        <div className="border-aidest-border bg-aidest-surface shadow-soft rounded-[2rem] border p-6">
                            <p className="text-aidest-green text-xs font-extrabold tracking-[0.14em] uppercase">
                                On this page
                            </p>

                            <nav aria-label="Privacy Policy sections" className="mt-5">
                                <ol className="space-y-1">
                                    {sections.map((section, index) => (
                                        <li key={section.id}>
                                            <a
                                                href={`#${section.id}`}
                                                className="group text-aidest-muted hover:text-aidest-navy flex items-start gap-3 rounded-xl px-3 py-2.5 text-sm leading-6 transition hover:bg-white"
                                            >
                                                <span className="font-display text-aidest-green mt-0.5 text-xs font-extrabold">
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>

                                                <span>{section.label}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ol>
                            </nav>
                        </div>
                    </aside>

                    <main className="min-w-0">
                        <div className="border-aidest-border bg-aidest-surface-blue mb-10 rounded-[2rem] border p-6 sm:p-7">
                            <div className="flex items-start gap-4">
                                <span className="text-aidest-blue ring-aidest-border grid size-11 shrink-0 place-items-center rounded-2xl bg-white shadow-sm ring-1">
                                    <HiOutlineShieldCheck className="size-5" aria-hidden="true" />
                                </span>

                                <div>
                                    <h2 className="font-display text-aidest-navy text-xl font-extrabold">
                                        Our privacy commitment
                                    </h2>

                                    <p className="text-aidest-muted mt-3 leading-7">
                                        Aidest aims to collect only information that is relevant to
                                        a legitimate purpose, use it responsibly, protect it through
                                        proportionate safeguards, and respect the rights of the
                                        individuals to whom it relates.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-14">
                            <PrivacySection id="introduction" number="01" title="Introduction">
                                <p>
                                    Aidest Consulting Group Limited respects the privacy of website
                                    visitors, prospective and existing clients, applicants,
                                    associates, suppliers, partners, consultants, and other
                                    individuals who communicate with the firm.
                                </p>

                                <p>
                                    This Privacy Policy explains what personal data Aidest may
                                    collect, why it is processed, how it may be shared, how long it
                                    may be retained, and the rights available to data subjects.
                                </p>

                                <p>
                                    Aidest processes personal data in accordance with applicable
                                    Kenyan data-protection law, including principles of lawfulness,
                                    fairness, transparency, purpose limitation, data minimisation,
                                    accuracy, storage limitation, integrity, confidentiality, and
                                    accountability.
                                </p>
                            </PrivacySection>

                            <PrivacySection id="scope" number="02" title="Scope of this Policy">
                                <p>This Policy applies to personal data collected through:</p>

                                <PrivacyList
                                    items={[
                                        "The Aidest website.",
                                        "Contact and consultation-request forms.",
                                        "Career, associate, specialist, and professional-network forms.",
                                        "WhatsApp messages initiated through website links.",
                                        "Email, telephone, virtual meetings, and other business communications.",
                                        "Client, supplier, partner, and stakeholder interactions.",
                                        "Events, meetings, proposals, questionnaires, and professional engagements.",
                                    ]}
                                />

                                <p>
                                    A separate contract, engagement letter, project privacy notice,
                                    employee policy, applicant notice, or client instruction may
                                    supplement this Policy where a particular engagement involves
                                    additional or specialised processing.
                                </p>
                            </PrivacySection>

                            <PrivacySection
                                id="controller"
                                number="03"
                                title="Who Controls Your Personal Data"
                            >
                                <p>
                                    For personal data collected for Aidest’s own business, website,
                                    communications, recruitment, and administrative purposes, Aidest
                                    Consulting Group Limited ordinarily acts as the data controller.
                                </p>

                                <p>
                                    In some client engagements, Aidest may process information on
                                    behalf of a client. In that situation, the client may be the
                                    data controller and Aidest may act as a data processor or
                                    service provider under the applicable engagement terms.
                                </p>

                                <p>
                                    Questions about the relevant processing role may be directed to{" "}
                                    <a
                                        href={`mailto:${PRIVACY_EMAIL}`}
                                        className="text-aidest-blue hover:text-aidest-green font-bold transition"
                                    >
                                        {PRIVACY_EMAIL}
                                    </a>
                                    .
                                </p>
                            </PrivacySection>

                            <PrivacySection
                                id="data-collected"
                                number="04"
                                title="Personal Data We May Collect"
                            >
                                <p>
                                    Depending on how you interact with Aidest, the firm may collect
                                    the following categories of personal data:
                                </p>

                                <div className="mt-6 grid gap-5 md:grid-cols-2">
                                    <DataCategory
                                        title="Identity information"
                                        items={[
                                            "Full name",
                                            "Professional title",
                                            "Employer or organisation",
                                            "Username or profile name where relevant",
                                        ]}
                                    />

                                    <DataCategory
                                        title="Contact information"
                                        items={[
                                            "Email address",
                                            "Telephone number",
                                            "WhatsApp number",
                                            "Location, county, or country",
                                            "Business address where relevant",
                                        ]}
                                    />

                                    <DataCategory
                                        title="Professional information"
                                        items={[
                                            "Qualifications",
                                            "Areas of expertise",
                                            "Employment history",
                                            "Professional memberships",
                                            "LinkedIn or professional profile",
                                            "References and availability",
                                        ]}
                                    />

                                    <DataCategory
                                        title="Assignment information"
                                        items={[
                                            "Organisation type",
                                            "Service of interest",
                                            "Project objectives",
                                            "Expected timeline",
                                            "Indicative budget",
                                            "Operational or institutional challenges",
                                        ]}
                                    />

                                    <DataCategory
                                        title="Communication information"
                                        items={[
                                            "Messages and enquiries",
                                            "Meeting notes",
                                            "Correspondence",
                                            "Feedback and complaints",
                                            "Preferences for follow-up",
                                        ]}
                                    />

                                    <DataCategory
                                        title="Technical information"
                                        items={[
                                            "Internet Protocol address",
                                            "Browser and device information",
                                            "Website pages visited",
                                            "Date and time of access",
                                            "Referral and diagnostic data",
                                        ]}
                                    />
                                </div>

                                <p>
                                    Aidest does not intentionally request special categories of
                                    personal data through its general website forms. You should
                                    avoid submitting medical records, identity documents, financial
                                    details, biometric information, political opinions, religious
                                    information, or similarly sensitive data unless specifically
                                    requested through an appropriate secure process.
                                </p>
                            </PrivacySection>

                            <PrivacySection
                                id="collection-methods"
                                number="05"
                                title="How We Collect Personal Data"
                            >
                                <p>Aidest may collect data:</p>

                                <PrivacyList
                                    items={[
                                        "Directly from you when you complete a form, send a message, call, email, attend a meeting, or provide documents.",
                                        "From your organisation, employer, authorised representative, or project team.",
                                        "From professional networking platforms and publicly available professional sources.",
                                        "From referees, professional bodies, regulators, or former employers where lawful and relevant.",
                                        "Automatically through website hosting, security logs, cookies, analytics, or similar technologies.",
                                        "From clients or partners where Aidest is engaged to provide professional services involving personal data.",
                                    ]}
                                />

                                <p>
                                    Where another person provides your information, Aidest may take
                                    reasonable steps to confirm that the information was provided
                                    lawfully and that you have received appropriate notice.
                                </p>
                            </PrivacySection>

                            <PrivacySection
                                id="purposes"
                                number="06"
                                title="How We Use Personal Data"
                            >
                                <p>Aidest may process personal data to:</p>

                                <PrivacyList
                                    items={[
                                        "Respond to enquiries and professional communications.",
                                        "Review consultation requests and prospective assignments.",
                                        "Arrange meetings and communicate about services.",
                                        "Prepare proposals, contracts, project plans, or engagement documents.",
                                        "Deliver consulting and advisory services.",
                                        "Assess career, associate, supplier, or partnership applications.",
                                        "Maintain professional and business records.",
                                        "Manage client, supplier, consultant, and stakeholder relationships.",
                                        "Verify qualifications, references, authority, or professional information where appropriate.",
                                        "Administer invoices, payments, procurement, and contractual obligations.",
                                        "Improve the website, services, forms, communication, and user experience.",
                                        "Protect website security and prevent fraud, misuse, and unauthorised access.",
                                        "Comply with legal, regulatory, tax, accounting, reporting, and professional obligations.",
                                        "Establish, exercise, or defend legal claims.",
                                        "Send relevant business updates where legally permitted.",
                                    ]}
                                />
                            </PrivacySection>

                            <PrivacySection
                                id="lawful-bases"
                                number="07"
                                title="Lawful Bases for Processing"
                            >
                                <p>
                                    Aidest will process personal data only where there is an
                                    appropriate legal basis. Depending on the circumstances, this
                                    may include:
                                </p>

                                <LegalBasis
                                    title="Consent"
                                    description="Where you have freely agreed to a specific use of your information, such as receiving optional communications."
                                />

                                <LegalBasis
                                    title="Steps before a contract"
                                    description="Where processing is necessary to review a consultation request, prepare a proposal, or take steps at your request before entering into an engagement."
                                />

                                <LegalBasis
                                    title="Performance of a contract"
                                    description="Where information is needed to deliver an agreed service, manage an engagement, process payment, or fulfil contractual obligations."
                                />

                                <LegalBasis
                                    title="Legal obligation"
                                    description="Where processing is required by tax, employment, procurement, regulatory, court, law-enforcement, or other applicable legal requirements."
                                />

                                <LegalBasis
                                    title="Legitimate interests"
                                    description="Where Aidest has a legitimate business, security, relationship-management, administrative, or professional interest that is not overridden by your rights and freedoms."
                                />

                                <LegalBasis
                                    title="Public interest or legal claims"
                                    description="Where processing is permitted or required for a lawful public-interest function or for the establishment, exercise, or defence of legal claims."
                                />
                            </PrivacySection>

                            <PrivacySection
                                id="consultation-data"
                                number="08"
                                title="Consultation Requests"
                            >
                                <p>
                                    When you submit a consultation request, Aidest may process your
                                    name, organisation, position, contact information, location,
                                    organisation type, service of interest, assignment stage,
                                    timeline, budget indication, preferred contact method, and
                                    assignment description.
                                </p>

                                <p>
                                    This information is used to understand the prospective
                                    assignment, determine whether Aidest has relevant capability and
                                    availability, prepare for an initial discussion, and decide
                                    whether to propose an engagement.
                                </p>

                                <p>
                                    Website consultation forms may generate a WhatsApp-ready
                                    message. The information is not delivered to Aidest until you
                                    review and send the message through WhatsApp.
                                </p>
                            </PrivacySection>

                            <PrivacySection id="contact-data" number="09" title="General Enquiries">
                                <p>
                                    General contact information may be used to respond to questions,
                                    partnership proposals, supplier communication, feedback, media
                                    enquiries, speaking invitations, and other professional
                                    messages.
                                </p>

                                <p>
                                    Aidest may retain reasonable records of the communication to
                                    manage follow-up, maintain continuity, resolve concerns, protect
                                    legal rights, and improve its services.
                                </p>
                            </PrivacySection>

                            <PrivacySection
                                id="career-data"
                                number="10"
                                title="Careers, Associates, and Professional Applications"
                            >
                                <p>
                                    Aidest may collect professional information from individuals
                                    seeking employment, consultancy, associate, specialist,
                                    internship, fieldwork, research, or project-based opportunities.
                                </p>

                                <p>This information may include:</p>

                                <PrivacyList
                                    items={[
                                        "Identity and contact details.",
                                        "Location and availability.",
                                        "Qualifications and professional memberships.",
                                        "Employment and assignment history.",
                                        "Areas of expertise and sector experience.",
                                        "LinkedIn or other professional profiles.",
                                        "Curriculum vitae and supporting documents.",
                                        "References and verification information.",
                                    ]}
                                />

                                <p>
                                    The information may be used to assess suitability, communicate
                                    about opportunities, verify professional information, establish
                                    an associate pool, and meet contractual or legal obligations.
                                </p>

                                <p>
                                    Submission does not guarantee employment or engagement. Aidest
                                    may retain relevant professional profiles for future
                                    opportunities, subject to a reasonable retention period and your
                                    rights under applicable law.
                                </p>
                            </PrivacySection>

                            <PrivacySection
                                id="technical-data"
                                number="11"
                                title="Technical and Website-Usage Data"
                            >
                                <p>
                                    Aidest’s hosting, security, analytics, or infrastructure
                                    providers may automatically record limited technical information
                                    when you access the website.
                                </p>

                                <p>This may include:</p>

                                <PrivacyList
                                    items={[
                                        "IP address and approximate location.",
                                        "Browser, operating system, and device type.",
                                        "Pages requested and time spent on the website.",
                                        "Referring website or campaign information.",
                                        "Error logs, security events, and diagnostic information.",
                                    ]}
                                />

                                <p>
                                    This information may be used to maintain security, troubleshoot
                                    faults, understand website performance, prevent abuse, and
                                    improve user experience.
                                </p>
                            </PrivacySection>

                            <PrivacySection
                                id="cookies"
                                number="12"
                                title="Cookies and Similar Technologies"
                            >
                                <p>
                                    Cookies are small files or identifiers stored on or associated
                                    with your device. Aidest may use cookies or similar technologies
                                    where necessary for website functionality, security, user
                                    preferences, performance measurement, or analytics.
                                </p>

                                <p>Cookies may include:</p>

                                <PrivacyList
                                    items={[
                                        "Strictly necessary cookies required for security or core website operation.",
                                        "Preference cookies that remember selections or display choices.",
                                        "Analytics cookies that help measure website traffic and performance.",
                                        "Third-party cookies introduced by embedded tools, videos, social links, or external services.",
                                    ]}
                                />

                                <p>
                                    Non-essential cookies should be used only in accordance with
                                    applicable consent requirements. You may also manage cookies
                                    through your browser settings, although disabling certain
                                    cookies may affect website functionality.
                                </p>

                                <p>
                                    Where Aidest introduces analytics, advertising, embedded media,
                                    or other non-essential tracking, the website should display an
                                    appropriate cookie notice or consent mechanism.
                                </p>
                            </PrivacySection>

                            <PrivacySection
                                id="sharing"
                                number="13"
                                title="When We May Share Personal Data"
                            >
                                <p>
                                    Aidest does not sell personal data. Information may, however, be
                                    shared where reasonably necessary with:
                                </p>

                                <PrivacyList
                                    items={[
                                        "Authorised Aidest personnel and consultants who need the information for their work.",
                                        "Professional associates or subject-matter specialists involved in an assignment.",
                                        "Clients where Aidest is processing information within an agreed project.",
                                        "Hosting, email, communication, storage, security, analytics, and technology providers.",
                                        "Accountants, auditors, insurers, advocates, and other professional advisers.",
                                        "Government bodies, regulators, courts, or law-enforcement agencies where disclosure is lawfully required.",
                                        "A successor, purchaser, or restructuring party in connection with a lawful business reorganisation or transfer.",
                                    ]}
                                />

                                <p>
                                    Aidest will seek to limit disclosures to information reasonably
                                    necessary for the relevant purpose and may use contractual,
                                    confidentiality, security, or data-processing controls where
                                    appropriate.
                                </p>
                            </PrivacySection>

                            <PrivacySection
                                id="processors"
                                number="14"
                                title="External Service Providers"
                            >
                                <p>
                                    Aidest may rely on external providers for website hosting, cloud
                                    storage, email, communication, document management, analytics,
                                    cybersecurity, professional collaboration, and related
                                    operational services.
                                </p>

                                <p>
                                    These providers may process personal data on Aidest’s behalf or
                                    as independent controllers, depending on the service.
                                </p>

                                <p>
                                    The website may direct users to WhatsApp for message delivery
                                    and to LinkedIn or other platforms for professional information.
                                    Those providers process information under their own terms and
                                    privacy policies.
                                </p>
                            </PrivacySection>

                            <PrivacySection
                                id="cross-border"
                                number="15"
                                title="Cross-Border Processing"
                            >
                                <p>
                                    Some technology, hosting, communication, cloud, professional, or
                                    client services may process or store information outside Kenya.
                                </p>

                                <p>
                                    Where personal data is transferred internationally, Aidest will
                                    seek to ensure that the transfer is permitted under applicable
                                    law and supported by appropriate safeguards. These may include:
                                </p>

                                <PrivacyList
                                    items={[
                                        "Transfer to a jurisdiction with an adequate level of protection.",
                                        "Contractual safeguards with the recipient.",
                                        "Explicit consent where legally appropriate.",
                                        "Necessity for performance of a contract or implementation of pre-contractual measures.",
                                        "Another lawful transfer mechanism recognised by applicable law.",
                                    ]}
                                />
                            </PrivacySection>

                            <PrivacySection id="retention" number="16" title="Data Retention">
                                <p>
                                    Aidest retains personal data only for as long as reasonably
                                    necessary for the purpose for which it was collected and for
                                    applicable legal, accounting, contractual, professional,
                                    security, and dispute-resolution requirements.
                                </p>

                                <p>
                                    Retention periods may vary according to the nature of the
                                    information. Aidest may consider:
                                </p>

                                <PrivacyList
                                    items={[
                                        "Whether an enquiry developed into a client engagement.",
                                        "The duration of a contractual or professional relationship.",
                                        "Applicable limitation, tax, employment, procurement, or regulatory periods.",
                                        "Whether information is required to establish, exercise, or defend a legal claim.",
                                        "Whether an applicant has consented to consideration for future opportunities.",
                                        "Security, fraud-prevention, and audit requirements.",
                                    ]}
                                />

                                <p>
                                    When information is no longer required, Aidest may securely
                                    delete, destroy, anonymise, or archive it where continued
                                    retention is legally permitted or required.
                                </p>
                            </PrivacySection>

                            <PrivacySection id="security" number="17" title="Data Security">
                                <p>
                                    Aidest seeks to use reasonable administrative, organisational,
                                    contractual, and technical safeguards appropriate to the nature
                                    and risk of the personal data processed.
                                </p>

                                <p>Measures may include:</p>

                                <PrivacyList
                                    items={[
                                        "Role-based or need-to-know access controls.",
                                        "Password protection and authentication controls.",
                                        "Secure hosting and encrypted communication where supported.",
                                        "Backups, monitoring, logging, and malware protection.",
                                        "Confidentiality obligations for personnel and consultants.",
                                        "Vendor and processor due diligence.",
                                        "Data minimisation and retention controls.",
                                        "Incident identification and response procedures.",
                                    ]}
                                />

                                <p>
                                    No internet transmission, storage platform, or information
                                    system is completely secure. Accordingly, Aidest cannot
                                    guarantee absolute security, but it will take proportionate
                                    steps to manage identified risks.
                                </p>
                            </PrivacySection>

                            <PrivacySection
                                id="rights"
                                number="18"
                                title="Your Data-Protection Rights"
                            >
                                <p>
                                    Subject to applicable law and any lawful limitations, you may
                                    have the right to:
                                </p>

                                <div className="mt-6 grid gap-5 md:grid-cols-2">
                                    <RightCard
                                        title="Be informed"
                                        description="Receive clear information about how and why your personal data is processed."
                                    />

                                    <RightCard
                                        title="Access your data"
                                        description="Request confirmation of processing and access to personal data held about you."
                                    />

                                    <RightCard
                                        title="Request correction"
                                        description="Ask for inaccurate, incomplete, outdated, or misleading personal data to be corrected."
                                    />

                                    <RightCard
                                        title="Request deletion"
                                        description="Ask for personal data to be erased where there is no lawful reason to continue processing it."
                                    />

                                    <RightCard
                                        title="Object to processing"
                                        description="Object to certain processing, including some processing based on legitimate interests or direct marketing."
                                    />

                                    <RightCard
                                        title="Restrict processing"
                                        description="Request limitation of processing in circumstances recognised by law."
                                    />

                                    <RightCard
                                        title="Data portability"
                                        description="Request eligible data in a structured and commonly used format where applicable."
                                    />

                                    <RightCard
                                        title="Withdraw consent"
                                        description="Withdraw consent at any time where consent is the basis of processing, without affecting earlier lawful processing."
                                    />

                                    <RightCard
                                        title="Challenge automated decisions"
                                        description="Seek protection from certain decisions based solely on automated processing where applicable."
                                    />

                                    <RightCard
                                        title="Make a complaint"
                                        description="Raise a concern with Aidest or lodge a complaint with the relevant data-protection authority."
                                    />
                                </div>
                            </PrivacySection>

                            <PrivacySection
                                id="rights-requests"
                                number="19"
                                title="How to Exercise Your Rights"
                            >
                                <p>
                                    You may submit a data-protection request by emailing{" "}
                                    <a
                                        href={`mailto:${PRIVACY_EMAIL}`}
                                        className="text-aidest-blue hover:text-aidest-green font-bold transition"
                                    >
                                        {PRIVACY_EMAIL}
                                    </a>
                                    .
                                </p>

                                <p>
                                    To protect personal data, Aidest may ask you to provide
                                    sufficient information to verify your identity and understand
                                    the scope of your request.
                                </p>

                                <p>
                                    Aidest will respond within the period required by applicable
                                    law. A request may be restricted or refused where permitted by
                                    law, including where it would adversely affect another person’s
                                    rights, compromise confidentiality, interfere with legal
                                    obligations, or is manifestly unfounded or excessive.
                                </p>

                                <p>
                                    Aidest will ordinarily not charge a fee for a legitimate
                                    request, but a reasonable fee may be considered where permitted
                                    by law and a request is repetitive, excessive, or manifestly
                                    unfounded.
                                </p>
                            </PrivacySection>

                            <PrivacySection
                                id="marketing"
                                number="20"
                                title="Marketing and Professional Updates"
                            >
                                <p>
                                    Aidest may send service information, invitations, insights, or
                                    professional updates where you have consented or where another
                                    lawful basis permits the communication.
                                </p>

                                <p>
                                    You may opt out of optional marketing communication at any time
                                    using the unsubscribe method provided or by contacting Aidest.
                                </p>

                                <p>
                                    Opting out of marketing does not prevent Aidest from sending
                                    necessary communications relating to an enquiry, contract,
                                    project, payment, security matter, or legal obligation.
                                </p>
                            </PrivacySection>

                            <PrivacySection id="children" number="21" title="Children’s Privacy">
                                <p>
                                    The website and Aidest’s consulting services are primarily
                                    intended for organisations and adult professionals.
                                </p>

                                <p>
                                    Aidest does not knowingly seek to collect personal data directly
                                    from children through its general website forms. Where a project
                                    requires processing children’s data, the processing should be
                                    governed by appropriate project-specific safeguards, legal
                                    authority, consent arrangements, and contractual controls.
                                </p>

                                <p>
                                    A parent or guardian who believes that a child has submitted
                                    personal data through the website may contact Aidest to request
                                    review and appropriate action.
                                </p>
                            </PrivacySection>

                            <PrivacySection
                                id="third-party-links"
                                number="22"
                                title="Third-Party Links and Platforms"
                            >
                                <p>
                                    The website may link to external websites and platforms,
                                    including WhatsApp, LinkedIn, and other social or professional
                                    services.
                                </p>

                                <p>
                                    Aidest does not control how those third parties collect, use,
                                    retain, or disclose personal information. You should review
                                    their privacy policies before providing information through
                                    those platforms.
                                </p>
                            </PrivacySection>

                            <PrivacySection
                                id="automated-decisions"
                                number="23"
                                title="Automated Decision-Making"
                            >
                                <p>
                                    Aidest does not intend to make decisions that produce
                                    significant legal or similarly important effects solely through
                                    automated processing of information submitted through the
                                    website.
                                </p>

                                <p>
                                    Website forms may automatically validate entries, structure
                                    messages, route users to WhatsApp, detect errors, or apply
                                    security controls. These functions are intended to facilitate
                                    communication and protect the website rather than make
                                    substantive decisions about individuals.
                                </p>
                            </PrivacySection>

                            <PrivacySection
                                id="breaches"
                                number="24"
                                title="Personal-Data Breaches"
                            >
                                <p>
                                    Where Aidest becomes aware of a personal-data breach, it will
                                    assess the nature, scope, affected information, likely
                                    consequences, and appropriate containment and remedial action.
                                </p>

                                <p>
                                    Aidest will notify the relevant authority and affected
                                    individuals where notification is required by applicable law.
                                </p>

                                <p>
                                    Individuals who become aware of suspected unauthorised
                                    disclosure, loss, alteration, or misuse of personal information
                                    associated with Aidest should report it promptly to{" "}
                                    <a
                                        href={`mailto:${PRIVACY_EMAIL}`}
                                        className="text-aidest-blue hover:text-aidest-green font-bold transition"
                                    >
                                        {PRIVACY_EMAIL}
                                    </a>
                                    .
                                </p>
                            </PrivacySection>

                            <PrivacySection
                                id="changes"
                                number="25"
                                title="Changes to this Privacy Policy"
                            >
                                <p>
                                    Aidest may update this Policy to reflect changes in law,
                                    technology, website features, third-party services,
                                    organisational practices, or the nature of its professional
                                    activities.
                                </p>

                                <p>
                                    The updated Policy will be published on this page with a revised
                                    effective or last-updated date. Material changes may also be
                                    communicated through another appropriate channel where
                                    reasonably necessary.
                                </p>
                            </PrivacySection>

                            <PrivacySection
                                id="complaints"
                                number="26"
                                title="Questions and Complaints"
                            >
                                <p>
                                    Privacy questions, rights requests, or complaints may be
                                    directed to:
                                </p>

                                <div className="border-aidest-border bg-aidest-surface mt-6 rounded-3xl border p-6">
                                    <p className="font-display text-aidest-navy text-xl font-extrabold">
                                        Aidest Consulting Group Limited
                                    </p>

                                    <p className="text-aidest-muted mt-3 leading-7">
                                        Kenya
                                        <br />
                                        Email:{" "}
                                        <a
                                            href={`mailto:${PRIVACY_EMAIL}`}
                                            className="text-aidest-blue hover:text-aidest-green font-bold transition"
                                        >
                                            {PRIVACY_EMAIL}
                                        </a>
                                    </p>
                                </div>

                                <p>
                                    Aidest encourages individuals to raise concerns directly so they
                                    can be reviewed and addressed. You also have the right to lodge
                                    a complaint with Kenya’s Office of the Data Protection
                                    Commissioner where applicable.
                                </p>
                            </PrivacySection>
                        </div>

                        <PrivacyPageFooter />
                    </main>
                </Container>
            </section>
        </>
    );
}

interface PrivacySummaryCardProps {
    label: string;
    value: string;
    icon: IconType;
}

function PrivacySummaryCard({ label, value, icon: Icon }: PrivacySummaryCardProps) {
    return (
        <article className="border-aidest-border bg-aidest-surface flex items-start gap-4 rounded-3xl border p-5">
            <span className="text-aidest-blue ring-aidest-border grid size-11 shrink-0 place-items-center rounded-2xl bg-white shadow-sm ring-1">
                <Icon className="size-5" aria-hidden="true" />
            </span>

            <div>
                <p className="text-aidest-green text-xs font-extrabold tracking-[0.12em] uppercase">
                    {label}
                </p>

                <p className="text-aidest-navy mt-2 font-bold">{value}</p>
            </div>
        </article>
    );
}

interface PrivacySectionProps {
    id: string;
    number: string;
    title: string;
    children: React.ReactNode;
}

function PrivacySection({ id, number, title, children }: PrivacySectionProps) {
    return (
        <section id={id} className="scroll-mt-32">
            <div className="border-aidest-border flex items-start gap-4 border-b pb-5">
                <span className="bg-aidest-navy font-display text-aidest-lime grid size-10 shrink-0 place-items-center rounded-2xl text-xs font-extrabold">
                    {number}
                </span>

                <h2 className="font-display text-aidest-navy pt-1 text-2xl font-extrabold tracking-[-0.025em] sm:text-3xl">
                    {title}
                </h2>
            </div>

            <div className="text-aidest-muted mt-6 space-y-5 text-base leading-8 sm:text-[1.05rem]">
                {children}
            </div>
        </section>
    );
}

function PrivacyList({ items }: { items: string[] }) {
    return (
        <ul className="space-y-3">
            {items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                    <span className="bg-aidest-green mt-3 size-1.5 shrink-0 rounded-full" />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}

interface DataCategoryProps {
    title: string;
    items: string[];
}

function DataCategory({ title, items }: DataCategoryProps) {
    return (
        <article className="border-aidest-border bg-aidest-surface rounded-3xl border p-5">
            <div className="flex items-center gap-3">
                <span className="text-aidest-blue ring-aidest-border grid size-9 place-items-center rounded-xl bg-white shadow-sm ring-1">
                    <HiOutlineLockClosed className="size-4" aria-hidden="true" />
                </span>

                <h3 className="font-display text-aidest-navy text-lg font-extrabold">{title}</h3>
            </div>

            <ul className="text-aidest-muted mt-5 space-y-2.5 text-sm leading-6">
                {items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                        <span className="bg-aidest-green mt-2 size-1.5 shrink-0 rounded-full" />
                        {item}
                    </li>
                ))}
            </ul>
        </article>
    );
}

interface LegalBasisProps {
    title: string;
    description: string;
}

function LegalBasis({ title, description }: LegalBasisProps) {
    return (
        <article className="border-aidest-border bg-aidest-surface mt-4 rounded-3xl border p-5">
            <h3 className="font-display text-aidest-navy text-lg font-extrabold">{title}</h3>

            <p className="text-aidest-muted mt-2 text-sm leading-7">{description}</p>
        </article>
    );
}

interface RightCardProps {
    title: string;
    description: string;
}

function RightCard({ title, description }: RightCardProps) {
    return (
        <article className="border-aidest-border shadow-soft rounded-3xl border bg-white p-5">
            <span className="bg-aidest-surface-green text-aidest-green grid size-9 place-items-center rounded-xl">
                <HiOutlineShieldCheck className="size-4" aria-hidden="true" />
            </span>

            <h3 className="font-display text-aidest-navy mt-4 text-lg font-extrabold">{title}</h3>

            <p className="text-aidest-muted mt-2 text-sm leading-7">{description}</p>
        </article>
    );
}

function PrivacyPageFooter() {
    return (
        <div className="bg-aidest-navy mt-16 rounded-[2rem] p-7 text-white sm:p-9">
            <div className="flex items-start gap-4">
                <span className="text-aidest-lime hidden size-12 shrink-0 place-items-center rounded-2xl bg-white/10 sm:grid">
                    <HiOutlineShieldCheck className="size-6" aria-hidden="true" />
                </span>

                <div>
                    <h2 className="font-display text-2xl font-extrabold">
                        Understand the terms governing this website
                    </h2>

                    <p className="mt-4 max-w-2xl leading-8 text-white/65">
                        The Privacy Policy should be read together with Aidest’s Terms and
                        Conditions.
                    </p>

                    <Link
                        to="/terms-of-use"
                        className="group text-aidest-lime mt-6 inline-flex items-center gap-3 font-extrabold"
                    >
                        View Terms and Conditions
                        <HiArrowUpRight
                            className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                        />
                    </Link>
                </div>
            </div>
        </div>
    );
}
