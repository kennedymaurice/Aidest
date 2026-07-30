import type { IconType } from "react-icons";
import {
    HiArrowUpRight,
    HiOutlineDocumentText,
    HiOutlineEnvelope,
    HiOutlineExclamationTriangle,
    HiOutlineScale,
} from "react-icons/hi2";
import { Link } from "react-router";

import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const EFFECTIVE_DATE = "25 July 2026";
const CONTACT_EMAIL = "info@aidestconsulting.co.ke";

const sections = [
    { id: "acceptance", label: "Acceptance of these Terms" },
    { id: "about-aidest", label: "About Aidest" },
    { id: "website-purpose", label: "Purpose of the Website" },
    { id: "eligibility", label: "Eligibility and Authority" },
    { id: "permitted-use", label: "Permitted Use" },
    { id: "prohibited-use", label: "Prohibited Conduct" },
    { id: "information-submissions", label: "Information You Submit" },
    { id: "consultations", label: "Consultation Requests" },
    { id: "careers", label: "Careers and Associate Applications" },
    {
        id: "equality-gender-parity",
        label: "Equality, Inclusion and Gender Parity",
    },
    {
        id: "whistleblowing",
        label: "Whistleblowing and Reporting Misconduct",
    },
    { id: "professional-services", label: "Professional Services" },
    { id: "intellectual-property", label: "Intellectual Property" },
    { id: "third-party-services", label: "Third-Party Services" },
    { id: "confidentiality", label: "Confidentiality" },
    { id: "disclaimers", label: "Disclaimers" },
    { id: "liability", label: "Limitation of Liability" },
    { id: "indemnity", label: "Indemnity" },
    { id: "availability", label: "Website Availability" },
    { id: "privacy", label: "Privacy and Data Protection" },
    { id: "termination", label: "Suspension or Termination" },
    { id: "changes", label: "Changes to these Terms" },
    { id: "governing-law", label: "Governing Law and Disputes" },
    { id: "general", label: "General Provisions" },
    { id: "contact", label: "Contact Us" },
];

export default function TermsPage() {
    useDocumentTitle("Terms and Conditions");

    return (
        <>
            <PageHeader
                eyebrow="Legal"
                title="Terms and Conditions"
                description="These Terms govern access to and use of the Aidest Consulting Group Limited website, forms, content, and online communication channels."
                breadcrumbs={[{ label: "Terms and Conditions" }]}
            />

            <section className="border-aidest-border border-b bg-white">
                <Container size="wide" className="py-8 sm:py-10">
                    <div className="grid gap-5 md:grid-cols-3">
                        <LegalSummaryCard
                            label="Effective date"
                            value={EFFECTIVE_DATE}
                            icon={HiOutlineDocumentText}
                        />

                        <LegalSummaryCard
                            label="Governing jurisdiction"
                            value="Republic of Kenya"
                            icon={HiOutlineScale}
                        />

                        <LegalSummaryCard
                            label="Legal enquiries"
                            value={CONTACT_EMAIL}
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

                            <nav aria-label="Terms and Conditions sections" className="mt-5">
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
                        <div className="mb-10 rounded-[2rem] border border-amber-200 bg-amber-50 p-6 sm:p-7">
                            <div className="flex items-start gap-4">
                                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white text-amber-700 shadow-sm ring-1 ring-amber-200">
                                    <HiOutlineExclamationTriangle
                                        className="size-5"
                                        aria-hidden="true"
                                    />
                                </span>

                                <div>
                                    <h2 className="font-display text-aidest-navy text-xl font-extrabold">
                                        Please read these Terms carefully
                                    </h2>

                                    <p className="text-aidest-muted mt-3 leading-7">
                                        By accessing or using this website, you confirm that you
                                        have read, understood, and agreed to these Terms. Where you
                                        use the website on behalf of an organisation, you also
                                        confirm that you are authorised to act for that
                                        organisation.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-14">
                            <LegalSection
                                id="acceptance"
                                number="01"
                                title="Acceptance of these Terms"
                            >
                                <p>
                                    These Terms and Conditions constitute an agreement between you
                                    and Aidest Consulting Group Limited concerning your access to
                                    and use of this website and its related forms, pages, content,
                                    links, and communication features.
                                </p>

                                <p>
                                    By visiting, browsing, submitting information through, or
                                    otherwise using the website, you agree to comply with these
                                    Terms and all laws and regulations applicable to you.
                                </p>

                                <p>
                                    Where you do not agree with these Terms, you should discontinue
                                    use of the website.
                                </p>
                            </LegalSection>

                            <LegalSection id="about-aidest" number="02" title="About Aidest">
                                <p>
                                    Aidest Consulting Group Limited is a founder-led
                                    multidisciplinary consultancy based in Kenya. Aidest provides
                                    and coordinates advisory services across project and programme
                                    management, procurement and supply-chain advisory, digital
                                    transformation, healthcare systems, and institutional
                                    strengthening.
                                </p>

                                <p>
                                    References in these Terms to “Aidest”, “we”, “us”, or “our”
                                    refer to Aidest Consulting Group Limited. References to “you” or
                                    “your” refer to a visitor, prospective client, applicant,
                                    partner, supplier, representative, or any other person using the
                                    website.
                                </p>
                            </LegalSection>

                            <LegalSection
                                id="website-purpose"
                                number="03"
                                title="Purpose of the Website"
                            >
                                <p>
                                    The website provides general information about Aidest, its
                                    services, industries, leadership, illustrative case studies,
                                    careers and associate opportunities, and methods of contacting
                                    the firm.
                                </p>

                                <p>The website may also allow you to:</p>

                                <LegalList
                                    items={[
                                        "Submit a general enquiry.",
                                        "Prepare and send a consultation request through WhatsApp.",
                                        "Express interest in employment, associate, specialist, or project-based opportunities.",
                                        "Review Aidest’s service and industry capabilities.",
                                        "Access articles, resources, insights, or other materials published by Aidest.",
                                        "Follow links to third-party communication or social-media platforms.",
                                    ]}
                                />

                                <p>
                                    Website content is provided for general information and
                                    business-development purposes. It does not, by itself, create a
                                    consultant-client, professional, fiduciary, employment, agency,
                                    partnership, or other contractual relationship.
                                </p>
                            </LegalSection>

                            <LegalSection
                                id="eligibility"
                                number="04"
                                title="Eligibility and Authority"
                            >
                                <p>
                                    You should use this website only where you have the legal
                                    capacity to do so. Where you submit information on behalf of an
                                    organisation, you represent that you have the authority or
                                    permission necessary to provide that information and initiate
                                    the communication.
                                </p>

                                <p>
                                    The website is not intentionally directed at children. A person
                                    below the age at which they can independently consent to the
                                    relevant processing should not submit personal information
                                    without the involvement of a parent, guardian, or authorised
                                    representative.
                                </p>
                            </LegalSection>

                            <LegalSection id="permitted-use" number="05" title="Permitted Use">
                                <p>
                                    You may use the website for lawful, professional, and
                                    informational purposes, including evaluating Aidest’s
                                    capabilities, contacting the firm, requesting a consultation, or
                                    submitting a genuine expression of interest.
                                </p>

                                <p>
                                    You may download or print reasonable extracts from the website
                                    for your own internal, non-commercial evaluation of Aidest,
                                    provided that you do not remove any copyright, attribution,
                                    trademark, or proprietary notice.
                                </p>
                            </LegalSection>

                            <LegalSection
                                id="prohibited-use"
                                number="06"
                                title="Prohibited Conduct"
                            >
                                <p>
                                    You must not use the website in a manner that is unlawful,
                                    fraudulent, abusive, disruptive, deceptive, or harmful to
                                    Aidest, another user, or a third party.
                                </p>

                                <p>In particular, you must not:</p>

                                <LegalList
                                    items={[
                                        "Attempt to gain unauthorised access to the website, server, hosting environment, administrative systems, forms, or connected services.",
                                        "Introduce malware, malicious scripts, harmful code, automated attacks, or other disruptive material.",
                                        "Scrape, harvest, crawl, copy, index, or extract website content or personal information through unauthorised automated means.",
                                        "Impersonate another person or organisation or misrepresent your identity, authority, qualifications, or intentions.",
                                        "Submit false, misleading, defamatory, abusive, discriminatory, threatening, unlawful, or infringing content.",
                                        "Use the website to send spam, unsolicited promotions, chain communications, or fraudulent proposals.",
                                        "Interfere with the security, performance, availability, or proper operation of the website.",
                                        "Use Aidest’s name, branding, content, credentials, case studies, or personnel profiles to imply an unauthorised relationship or endorsement.",
                                        "Reverse engineer, reproduce, commercially exploit, or create derivative works from protected website components except where permitted by law.",
                                        "Use the website or Aidest’s communication channels to discriminate against, harass, intimidate, exploit, threaten, or victimise another person.",
                                        "Knowingly submit a false, malicious, fabricated, or retaliatory whistleblower report.",
                                        "Attempt to identify, expose, threaten, punish, or disadvantage a whistleblower, complainant, witness, or person participating in an investigation.",
                                        "Conceal, destroy, alter, or interfere with evidence relating to suspected misconduct, discrimination, corruption, fraud, or another reportable concern.",
                                    ]}
                                />

                                <p>
                                    Unauthorised interference with computer systems may also result
                                    in liability under applicable Kenyan cybercrime and
                                    computer-misuse laws.
                                </p>
                            </LegalSection>

                            <LegalSection
                                id="information-submissions"
                                number="07"
                                title="Information You Submit"
                            >
                                <p>
                                    You are responsible for ensuring that information you submit
                                    through the website is accurate, relevant, lawful, and not
                                    misleading.
                                </p>

                                <p>
                                    You should not submit confidential, commercially sensitive,
                                    privileged, classified, health, financial, identity-document, or
                                    other highly sensitive information through a general website
                                    form or WhatsApp unless Aidest has specifically requested it and
                                    an appropriate secure channel has been agreed.
                                </p>

                                <p>
                                    By submitting information, you confirm that you have the right
                                    to provide it and that its processing by Aidest for the stated
                                    purpose will not violate another person’s rights.
                                </p>
                            </LegalSection>

                            <LegalSection
                                id="consultations"
                                number="08"
                                title="Consultation Requests"
                            >
                                <p>
                                    A consultation request is an invitation for Aidest to review a
                                    prospective assignment. It does not oblige Aidest to accept the
                                    assignment, provide advice, reserve capacity, attend a meeting,
                                    or issue a proposal.
                                </p>

                                <p>
                                    Aidest may request additional information, clarification,
                                    documents, or a discovery meeting before deciding whether it can
                                    support the assignment.
                                </p>

                                <p>
                                    Any professional engagement will be governed by a separate
                                    written proposal, engagement letter, contract, purchase order,
                                    or other mutually accepted document setting out matters such as:
                                </p>

                                <LegalList
                                    items={[
                                        "Scope of work and deliverables.",
                                        "Professional fees, taxes, expenses, and payment terms.",
                                        "Project timelines and client responsibilities.",
                                        "Confidentiality and data-handling requirements.",
                                        "Intellectual-property ownership and permitted use.",
                                        "Liability, warranties, termination, and dispute resolution.",
                                    ]}
                                />
                            </LegalSection>

                            <LegalSection
                                id="careers"
                                number="09"
                                title="Careers and Associate Applications"
                            >
                                <p>
                                    Submission of a career, associate, specialist, internship, or
                                    project-based expression of interest does not constitute an
                                    offer of employment, engagement, interview, placement, or future
                                    work.
                                </p>

                                <p>
                                    Aidest may retain relevant applicant information for
                                    consideration when suitable opportunities arise, subject to its
                                    Privacy Policy and applicable law.
                                </p>

                                <p>
                                    Aidest may verify qualifications, employment history,
                                    professional memberships, references, licences, and other
                                    information where this is relevant and legally permissible.
                                    Additional consent may be requested before reference or
                                    background checks are undertaken.
                                </p>

                                <p>
                                    Aidest seeks to make employment and professional-engagement
                                    decisions fairly and on the basis of relevant competence,
                                    qualifications, experience, integrity, performance,
                                    availability, and assignment requirements.
                                </p>

                                <p>
                                    Aidest does not support unlawful discrimination or harassment
                                    during recruitment, selection, onboarding, assignment
                                    allocation, remuneration, professional development, performance
                                    evaluation, promotion, or termination.
                                </p>

                                <p>
                                    Where reasonably practicable, Aidest may consider gender
                                    representation, inclusion, accessibility, regional
                                    participation, and opportunities for underrepresented
                                    professionals when forming internal or assignment-specific
                                    teams.
                                </p>
                            </LegalSection>

                            <LegalSection
                                id="equality-gender-parity"
                                number="10"
                                title="Equality, Inclusion and Gender Parity"
                            >
                                <p>
                                    Aidest is committed to conducting its professional activities in
                                    a manner that promotes equality, dignity, inclusion, fairness,
                                    and respect for every person.
                                </p>

                                <p>
                                    Aidest does not support unlawful discrimination, harassment,
                                    victimisation, exclusion, or unequal treatment on the basis of
                                    sex, gender, pregnancy, marital status, race, colour, ethnic or
                                    social origin, nationality, disability, age, religion, belief,
                                    language, health status, political or other opinion, or any
                                    other status protected by applicable law.
                                </p>

                                <p>This commitment applies, where relevant, to:</p>

                                <LegalList
                                    items={[
                                        "Recruitment, selection, appointment, and engagement of employees, consultants, associates, interns, suppliers, and project personnel.",
                                        "Allocation of assignments, responsibilities, professional-development opportunities, and leadership roles.",
                                        "Remuneration, fees, benefits, performance evaluation, promotion, and other terms of engagement.",
                                        "Participation in meetings, consultations, research, field activities, training, and stakeholder processes.",
                                        "Access to Aidest’s services, communication channels, and professional opportunities.",
                                        "Treatment of clients, partners, suppliers, community representatives, and other stakeholders.",
                                    ]}
                                />

                                <p>
                                    Aidest seeks to promote meaningful gender participation and to
                                    remove unreasonable barriers that may prevent women, men,
                                    persons with disabilities, young professionals, and other
                                    underrepresented groups from participating fully in professional
                                    and organisational opportunities.
                                </p>

                                <p>
                                    Where appropriate and lawful, Aidest may take proportionate
                                    affirmative or corrective measures intended to improve equality
                                    of opportunity, address identified disadvantage, or strengthen
                                    representation. Such measures will not replace competence,
                                    professional standards, assignment requirements, or legitimate
                                    selection criteria.
                                </p>

                                <p>
                                    Aidest supports equal remuneration for work of equal value and
                                    seeks to make employment and engagement decisions on the basis
                                    of relevant qualifications, competence, experience, performance,
                                    integrity, availability, and the genuine requirements of the
                                    role or assignment.
                                </p>

                                <p>
                                    Harassment, including sexual harassment, gender-based
                                    harassment, bullying, intimidation, degrading treatment, and
                                    retaliation against a person who raises a good-faith equality
                                    concern, is inconsistent with Aidest’s standards and may result
                                    in investigation, corrective action, termination of an
                                    engagement, referral to an employer or client, or reporting to
                                    an appropriate authority.
                                </p>

                                <p>
                                    A person who believes that they have experienced or witnessed
                                    discrimination, harassment, exclusion, or unfair treatment
                                    connected with Aidest may raise the matter through the contact
                                    details provided in these Terms. Reports will be handled as
                                    sensitively and confidentially as reasonably possible, subject
                                    to the need to investigate, respond fairly, protect affected
                                    persons, and comply with the law.
                                </p>
                            </LegalSection>

                            <LegalSection
                                id="whistleblowing"
                                number="11"
                                title="Whistleblowing and Reporting Misconduct"
                            >
                                <p>
                                    Aidest encourages employees, consultants, associates,
                                    applicants, clients, suppliers, partners, project participants,
                                    and members of the public to report genuine concerns about
                                    suspected wrongdoing connected with Aidest, its personnel, its
                                    assignments, or persons acting on its behalf.
                                </p>

                                <p>Reportable concerns may include suspected:</p>

                                <LegalList
                                    items={[
                                        "Bribery, corruption, fraud, theft, embezzlement, or financial misconduct.",
                                        "Conflict of interest, undisclosed personal benefit, favouritism, or improper influence.",
                                        "Procurement manipulation, collusion, bid interference, false invoicing, or supplier misconduct.",
                                        "Misuse of client, organisational, donor, or public resources.",
                                        "Falsification of records, qualifications, reports, evidence, data, expenses, or performance results.",
                                        "Serious breach of law, regulation, professional duty, contractual obligation, or Aidest policy.",
                                        "Discrimination, harassment, sexual harassment, gender-based violence, exploitation, abuse, or intimidation.",
                                        "Unsafe, unethical, environmentally harmful, or professionally improper conduct.",
                                        "Unauthorised disclosure, concealment, destruction, or misuse of confidential or personal information.",
                                        "Retaliation against a person who has raised or assisted with a genuine concern.",
                                        "Deliberate concealment of any of the matters listed above.",
                                    ]}
                                />

                                <p>
                                    A report should be made honestly and in good faith, with a
                                    reasonable belief that the information disclosed may be true. A
                                    reporter is not expected to prove the allegation before raising
                                    it, but should provide the available facts, documents, dates,
                                    persons involved, and other relevant information where
                                    reasonably possible.
                                </p>

                                <p>
                                    Reports may be submitted through Aidest’s official contact
                                    channels. Where the concern involves the person who ordinarily
                                    receives enquiries, the reporter should state that the
                                    communication is a confidential whistleblower report and request
                                    that it be escalated to an independent director, senior
                                    responsible person, professional adviser, client representative,
                                    or appropriate external authority.
                                </p>

                                <p>
                                    Aidest will seek to assess and address reports impartially,
                                    promptly, and proportionately. Depending on the nature of the
                                    concern, this may include:
                                </p>

                                <LegalList
                                    items={[
                                        "Acknowledging and recording the report.",
                                        "Conducting a preliminary assessment.",
                                        "Requesting clarification or supporting information.",
                                        "Preserving relevant documents and evidence.",
                                        "Appointing an appropriate person to investigate.",
                                        "Giving affected persons a fair opportunity to respond.",
                                        "Taking corrective, disciplinary, contractual, or protective action.",
                                        "Reporting suspected criminal, regulatory, professional, or safeguarding matters to a competent authority.",
                                        "Communicating an appropriate outcome to the reporter where lawful and reasonably possible.",
                                    ]}
                                />

                                <p>
                                    Aidest prohibits retaliation against a person who makes a
                                    genuine report, participates in an investigation, provides
                                    information, or refuses to participate in unlawful conduct.
                                    Prohibited retaliation includes dismissal, demotion,
                                    intimidation, harassment, threats, discrimination, unfavourable
                                    reassignment, denial of opportunity, adverse contractual
                                    treatment, blacklisting, or any comparable disadvantage.
                                </p>

                                <p>
                                    A person who believes they have experienced retaliation should
                                    report it immediately. Retaliation may itself result in
                                    disciplinary, contractual, legal, or regulatory action.
                                </p>

                                <p>
                                    Aidest will take reasonable steps to protect the identity of a
                                    reporter and the confidentiality of the report. However,
                                    absolute anonymity or confidentiality cannot be guaranteed where
                                    disclosure is necessary to conduct a fair investigation, protect
                                    another person, obtain legal advice, comply with a court order,
                                    fulfil a regulatory duty, or report suspected unlawful conduct.
                                </p>

                                <p>
                                    Anonymous reports may be considered, although anonymity can
                                    limit Aidest’s ability to verify facts, request further
                                    information, protect the reporter, or communicate the outcome.
                                </p>

                                <p>
                                    A report made honestly will not result in adverse action merely
                                    because it is not ultimately substantiated. This protection does
                                    not extend to a person who knowingly submits false information,
                                    fabricates evidence, acts maliciously, or uses the reporting
                                    process to harass, defame, threaten, or improperly disadvantage
                                    another person.
                                </p>

                                <p>
                                    Nothing in these Terms prevents a person from making a lawful
                                    report directly to the Ethics and Anti-Corruption Commission,
                                    the police, a regulator, a professional body, a court, a client,
                                    a donor, an employer, or another authority entitled to receive
                                    the information.
                                </p>
                            </LegalSection>

                            <LegalSection
                                id="professional-services"
                                number="12"
                                title="Professional Services and No Reliance"
                            >
                                <p>
                                    The website may discuss procurement, projects, technology,
                                    healthcare systems, operations, organisational development, and
                                    other professional matters. This information is general and does
                                    not constitute advice tailored to your organisation or
                                    circumstances.
                                </p>

                                <p>
                                    You should not make legal, financial, procurement, clinical,
                                    regulatory, technical, investment, employment, or operational
                                    decisions solely on the basis of website content.
                                </p>

                                <p>
                                    Professional advice can be given only after Aidest has reviewed
                                    sufficient facts and the parties have agreed upon the scope and
                                    terms of an engagement.
                                </p>
                            </LegalSection>

                            <LegalSection
                                id="intellectual-property"
                                number="13"
                                title="Intellectual Property"
                            >
                                <p>
                                    Unless otherwise stated, the website and its original content,
                                    design, layout, branding, graphics, written materials, service
                                    descriptions, methodologies, icons, documents, and other
                                    materials are owned by or licensed to Aidest.
                                </p>

                                <p>
                                    Aidest’s name, logo, visual identity, service names, and other
                                    distinguishing elements may not be used without prior written
                                    permission.
                                </p>

                                <p>
                                    You may not reproduce, republish, distribute, modify, sell,
                                    license, display, frame, mirror, or commercially exploit
                                    protected website materials except:
                                </p>

                                <LegalList
                                    items={[
                                        "With Aidest’s prior written permission.",
                                        "Where the website expressly authorises the use.",
                                        "For limited internal evaluation permitted by these Terms.",
                                        "Where the use is permitted by applicable law.",
                                    ]}
                                />

                                <p>
                                    Third-party names, trademarks, photographs, software, and
                                    materials remain the property of their respective owners.
                                </p>
                            </LegalSection>

                            <LegalSection
                                id="third-party-services"
                                number="14"
                                title="Third-Party Websites and Services"
                            >
                                <p>
                                    The website may contain links to WhatsApp, LinkedIn,
                                    social-media services, mapping tools, hosting providers, or
                                    other third-party websites and applications.
                                </p>

                                <p>
                                    These services are operated independently. Aidest does not
                                    control their availability, content, security, terms, privacy
                                    practices, or data-handling arrangements.
                                </p>

                                <p>
                                    Your use of a third-party service is governed by that provider’s
                                    terms and privacy policy. Opening a WhatsApp link, for example,
                                    transfers you to a service operated by Meta and may involve
                                    processing by that provider.
                                </p>

                                <p>
                                    A link does not necessarily constitute an endorsement,
                                    partnership, sponsorship, or warranty by Aidest.
                                </p>
                            </LegalSection>

                            <LegalSection id="confidentiality" number="15" title="Confidentiality">
                                <p>
                                    General website communication does not automatically create a
                                    contractual duty of confidentiality beyond the protections
                                    imposed by applicable law.
                                </p>

                                <p>
                                    Aidest will handle personal information in accordance with its
                                    Privacy Policy. However, prospective clients should avoid
                                    sending sensitive assignment documents before the parties have
                                    agreed on an appropriate confidentiality and information-sharing
                                    arrangement.
                                </p>

                                <p>
                                    Where an engagement requires formal confidentiality obligations,
                                    those obligations should be documented in a non-disclosure
                                    agreement, engagement contract, or other written instrument.
                                </p>

                                <p>
                                    Whistleblower reports, discrimination complaints, harassment
                                    reports, and related investigation materials will be handled on
                                    a need-to-know basis. Information may nevertheless be disclosed
                                    where reasonably necessary to investigate fairly, take
                                    corrective action, protect an affected person, obtain
                                    professional advice, comply with legal obligations, or make a
                                    report to an appropriate authority.
                                </p>
                            </LegalSection>

                            <LegalSection id="disclaimers" number="16" title="Disclaimers">
                                <p>
                                    The website is provided on an “as available” and “as presented”
                                    basis. Aidest seeks to maintain accurate and useful information
                                    but does not guarantee that every page will always be complete,
                                    current, error-free, uninterrupted, or suitable for a particular
                                    purpose.
                                </p>

                                <p>
                                    To the fullest extent permitted by law, Aidest disclaims implied
                                    warranties relating to merchantability, fitness for a particular
                                    purpose, non-infringement, uninterrupted access, or the absence
                                    of harmful components.
                                </p>

                                <p>
                                    Illustrative case studies, scenarios, expected outcomes, and
                                    examples are used to explain Aidest’s approach. Unless expressly
                                    identified as a verified completed assignment, they should not
                                    be interpreted as claims of work completed for a named or
                                    identifiable client.
                                </p>
                            </LegalSection>

                            <LegalSection
                                id="liability"
                                number="17"
                                title="Limitation of Liability"
                            >
                                <p>
                                    To the fullest extent permitted by applicable law, Aidest will
                                    not be liable for indirect, incidental, special, punitive,
                                    exemplary, or consequential loss arising from use of or
                                    inability to use the website.
                                </p>

                                <p>
                                    This includes, without limitation, loss of profits, revenue,
                                    opportunity, data, goodwill, business continuity, anticipated
                                    savings, or decisions made in reliance on general website
                                    information.
                                </p>

                                <p>
                                    Nothing in these Terms excludes or limits liability where
                                    exclusion or limitation would be unlawful, including liability
                                    arising from fraud, fraudulent misrepresentation, or another
                                    matter that cannot legally be excluded.
                                </p>
                            </LegalSection>

                            <LegalSection id="indemnity" number="18" title="Indemnity">
                                <p>
                                    To the extent permitted by law, you agree to indemnify and hold
                                    Aidest harmless from reasonable claims, losses, liabilities,
                                    costs, and expenses arising from:
                                </p>

                                <LegalList
                                    items={[
                                        "Your unlawful or unauthorised use of the website.",
                                        "Information or material you submit in breach of these Terms.",
                                        "Your infringement of another person’s rights.",
                                        "Your misrepresentation of identity, authority, qualifications, or facts.",
                                        "Your interference with the website or connected systems.",
                                    ]}
                                />
                            </LegalSection>

                            <LegalSection
                                id="availability"
                                number="19"
                                title="Website Availability and Changes"
                            >
                                <p>
                                    Aidest may update, suspend, restrict, withdraw, or discontinue
                                    any part of the website without prior notice where reasonably
                                    necessary.
                                </p>

                                <p>
                                    The website may be unavailable because of maintenance, hosting
                                    issues, security events, internet failures, third-party outages,
                                    system upgrades, or circumstances beyond Aidest’s reasonable
                                    control.
                                </p>

                                <p>
                                    Aidest does not guarantee that every link, feature, form,
                                    download, or third-party integration will remain continuously
                                    available.
                                </p>
                            </LegalSection>

                            <LegalSection
                                id="privacy"
                                number="20"
                                title="Privacy and Data Protection"
                            >
                                <p>
                                    Aidest’s collection and use of personal information through the
                                    website are described in its Privacy Policy.
                                </p>

                                <p>
                                    By submitting personal information, you acknowledge that it may
                                    be processed for the purpose of responding to your enquiry,
                                    evaluating a consultation request, considering a professional
                                    application, maintaining records, protecting the website, or
                                    complying with legal obligations.
                                </p>

                                <p>
                                    Personal information contained in whistleblower reports,
                                    equality complaints, witness statements, investigation records,
                                    and related correspondence may be processed for the prevention,
                                    detection, investigation, and remediation of misconduct;
                                    protection of affected persons; compliance with legal and
                                    contractual obligations; and the establishment, exercise, or
                                    defence of legal claims.
                                </p>

                                <p>
                                    Please review the{" "}
                                    <Link
                                        to="/privacy-policy"
                                        className="text-aidest-blue decoration-aidest-blue/30 hover:text-aidest-green font-bold underline underline-offset-4 transition"
                                    >
                                        Privacy Policy
                                    </Link>{" "}
                                    before submitting information.
                                </p>
                            </LegalSection>

                            <LegalSection
                                id="termination"
                                number="21"
                                title="Suspension or Termination of Access"
                            >
                                <p>
                                    Aidest may restrict, suspend, or terminate access to the website
                                    or its communication channels where it reasonably believes that
                                    a person:
                                </p>

                                <LegalList
                                    items={[
                                        "Has breached these Terms.",
                                        "Presents a security, legal, operational, or reputational risk.",
                                        "Is using the website fraudulently or abusively.",
                                        "Is interfering with another person’s use of the website.",
                                        "Has submitted unlawful, harmful, or misleading material.",
                                    ]}
                                />

                                <p>
                                    Termination does not affect rights, remedies, obligations, or
                                    liabilities that arose before the termination.
                                </p>
                            </LegalSection>

                            <LegalSection id="changes" number="22" title="Changes to these Terms">
                                <p>
                                    Aidest may amend these Terms to reflect changes in the website,
                                    services, technology, business operations, legal requirements,
                                    or risk management practices.
                                </p>

                                <p>
                                    The updated version will be published on this page with a
                                    revised effective or last-updated date. Continued use of the
                                    website after an update constitutes acceptance of the revised
                                    Terms.
                                </p>
                            </LegalSection>

                            <LegalSection
                                id="governing-law"
                                number="23"
                                title="Governing Law and Dispute Resolution"
                            >
                                <p>
                                    These Terms are governed by the laws of the Republic of Kenya.
                                </p>

                                <p>
                                    A concern or dispute relating to the website should first be
                                    submitted to Aidest in writing so that the parties can attempt
                                    to resolve it through good-faith discussion.
                                </p>

                                <p>
                                    Where a dispute cannot be resolved amicably, it will be subject
                                    to the jurisdiction of the courts of Kenya, unless the parties
                                    agree in writing to another lawful dispute-resolution process.
                                </p>
                            </LegalSection>

                            <LegalSection id="general" number="24" title="General Provisions">
                                <p>
                                    If any provision of these Terms is found to be unlawful,
                                    invalid, or unenforceable, the remaining provisions will
                                    continue in effect to the greatest extent permitted by law.
                                </p>

                                <p>
                                    A failure or delay by Aidest to enforce a provision does not
                                    constitute a waiver of that provision or any related right.
                                </p>

                                <p>
                                    You may not assign or transfer your rights or obligations under
                                    these Terms without Aidest’s prior written consent. Aidest may
                                    transfer its rights or obligations as part of a lawful
                                    reorganisation, transfer of business, or other legitimate
                                    arrangement.
                                </p>

                                <p>
                                    Headings are provided for convenience and do not affect
                                    interpretation.
                                </p>
                            </LegalSection>

                            <LegalSection id="contact" number="25" title="Contact Us">
                                <p>
                                    Questions, concerns, or legal notices relating to these Terms
                                    may be directed to:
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
                                            href={`mailto:${CONTACT_EMAIL}`}
                                            className="text-aidest-blue hover:text-aidest-green font-bold transition"
                                        >
                                            {CONTACT_EMAIL}
                                        </a>
                                    </p>
                                </div>
                            </LegalSection>
                        </div>

                        <LegalPageFooter
                            text="For information about how Aidest handles personal data, read our Privacy Policy."
                            linkLabel="View Privacy Policy"
                            linkTo="/privacy-policy"
                        />
                    </main>
                </Container>
            </section>
        </>
    );
}

interface LegalSummaryCardProps {
    label: string;
    value: string;
    icon: IconType;
}

function LegalSummaryCard({ label, value, icon: Icon }: LegalSummaryCardProps) {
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

interface LegalSectionProps {
    id: string;
    number: string;
    title: string;
    children: React.ReactNode;
}

function LegalSection({ id, number, title, children }: LegalSectionProps) {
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

function LegalList({ items }: { items: string[] }) {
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

interface LegalPageFooterProps {
    text: string;
    linkLabel: string;
    linkTo: string;
}

function LegalPageFooter({ text, linkLabel, linkTo }: LegalPageFooterProps) {
    return (
        <div className="bg-aidest-navy mt-16 rounded-[2rem] p-7 text-white sm:p-9">
            <p className="max-w-2xl text-lg leading-8 text-white/70">{text}</p>

            <Link
                to={linkTo}
                className="group text-aidest-lime mt-6 inline-flex items-center gap-3 font-extrabold"
            >
                {linkLabel}

                <HiArrowUpRight
                    className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                />
            </Link>
        </div>
    );
}
