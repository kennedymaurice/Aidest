import {
    HiCheck,
    HiOutlineChatBubbleLeftRight,
    HiOutlineClipboardDocumentCheck,
    HiOutlineLightBulb,
    HiOutlineShieldCheck,
} from "react-icons/hi2";

import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const consultationSteps = [
    {
        title: "Share the context",
        description:
            "Tell us about your organisation, assignment, priorities, and the challenge you are trying to address.",
        icon: HiOutlineClipboardDocumentCheck,
    },
    {
        title: "Initial review",
        description:
            "Aidest reviews the information to understand the scope, urgency, required expertise, and appropriate next step.",
        icon: HiOutlineLightBulb,
    },
    {
        title: "Discovery discussion",
        description:
            "Where appropriate, we arrange an initial conversation to clarify objectives, stakeholders, and expectations.",
        icon: HiOutlineChatBubbleLeftRight,
    },
    {
        title: "Proposed approach",
        description:
            "Aidest may then recommend a suitable engagement model, scope, timeline, and commercial approach.",
        icon: HiOutlineShieldCheck,
    },
];

const informationToPrepare = [
    "A clear description of the organisational challenge",
    "The intended objectives or outcomes",
    "The current stage of the assignment",
    "Relevant stakeholders or decision-makers",
    "The expected timeline",
    "Any known budget or procurement considerations",
];

export default function ConsultationPage() {
    useDocumentTitle("Request a Consultation");

    return (
        <>
            <PageHeader
                eyebrow="Request a consultation"
                title="Let us understand the assignment before defining the approach."
                description="Share your organisation's priorities, current challenges, and expected outcomes so Aidest can prepare for a focused and meaningful first conversation."
                breadcrumbs={[{ label: "Request Consultation" }]}
            />

            <section className="border-aidest-border border-b bg-white">
                <Container
                    size="wide"
                    className="grid gap-6 py-10 sm:py-12 md:grid-cols-2 xl:grid-cols-4"
                >
                    {consultationSteps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <article
                                key={step.title}
                                className="border-aidest-border bg-aidest-surface hover:border-aidest-blue/25 hover:bg-aidest-surface-blue hover:shadow-soft rounded-3xl border p-5 transition duration-300 hover:-translate-y-1"
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <span className="text-aidest-blue ring-aidest-border grid size-11 place-items-center rounded-2xl bg-white shadow-sm ring-1">
                                        <Icon className="size-5" aria-hidden="true" />
                                    </span>

                                    <span className="font-display text-aidest-green text-xs font-extrabold">
                                        0{index + 1}
                                    </span>
                                </div>

                                <h2 className="font-display text-aidest-navy mt-5 text-lg font-extrabold">
                                    {step.title}
                                </h2>

                                <p className="text-aidest-muted mt-3 text-sm leading-7">
                                    {step.description}
                                </p>
                            </article>
                        );
                    })}
                </Container>
            </section>

            <section className="section-padding bg-white">
                <Container
                    size="wide"
                    className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)] lg:gap-16"
                >
                    <div className="lg:sticky lg:top-32">
                        <span className="eyebrow">Consultation brief</span>

                        <h2 className="font-display text-aidest-navy mt-5 text-4xl font-extrabold tracking-[-0.045em] text-balance sm:text-5xl">
                            Provide enough context for a meaningful first conversation.
                        </h2>

                        <p className="text-aidest-muted mt-6 text-lg leading-8">
                            The more clearly you describe the assignment, the better Aidest can
                            understand the expertise, time, and engagement model it may require.
                        </p>

                        <div className="border-aidest-border bg-aidest-surface mt-9 rounded-[2rem] border p-6 sm:p-7">
                            <p className="text-aidest-green text-xs font-extrabold tracking-[0.14em] uppercase">
                                Helpful information to prepare
                            </p>

                            <ul className="mt-5 space-y-4">
                                {informationToPrepare.map((item) => (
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
                            <p className="text-aidest-lime text-xs font-extrabold tracking-[0.14em] uppercase">
                                What happens next
                            </p>

                            <p className="mt-4 leading-7 text-white/65">
                                Your request will open in WhatsApp as a structured message. You can
                                review it before sending it directly to Aidest.
                            </p>

                            <p className="mt-4 leading-7 text-white/65">
                                Submission does not create a contractual engagement. Aidest will
                                first review the request and determine the appropriate next step.
                            </p>
                        </div>
                    </div>

                    <ConsultationForm />
                </Container>
            </section>
        </>
    );
}
