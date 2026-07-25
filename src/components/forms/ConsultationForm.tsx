import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import {
    HiArrowUpRight,
    HiCheckCircle,
    HiOutlineBriefcase,
    HiOutlineBuildingOffice2,
    HiOutlineCalendarDays,
    HiOutlineCurrencyDollar,
    HiOutlineEnvelope,
    HiOutlineIdentification,
    HiOutlineMapPin,
    HiOutlinePhone,
    HiOutlineUser,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";
import { useForm } from "react-hook-form";

import { Button } from "@/components/common/Button";
import { services } from "@/data/services";
import { consultationSchema, type ConsultationFormValues } from "@/schemas/consultationSchema";

const WHATSAPP_NUMBER = "254714686134";

const fieldClassName =
    "mt-2 min-h-12 w-full rounded-2xl border border-aidest-border bg-white px-4 text-aidest-ink outline-none transition placeholder:text-aidest-subtle focus:border-aidest-blue focus:ring-4 focus:ring-aidest-blue/10";

const textareaClassName =
    "mt-2 w-full resize-y rounded-2xl border border-aidest-border bg-white px-4 py-3 text-aidest-ink outline-none transition placeholder:text-aidest-subtle focus:border-aidest-blue focus:ring-4 focus:ring-aidest-blue/10";

const labelClassName = "block text-sm font-bold text-aidest-navy";

const organisationTypes = [
    "Government or public institution",
    "NGO or development organisation",
    "Healthcare organisation",
    "Private enterprise",
    "Educational institution",
    "Professional association",
    "Community-based organisation",
    "Individual or independent professional",
    "Other",
];

const engagementStages = [
    "Exploring possible solutions",
    "Preparing a concept or proposal",
    "Planning a new project or programme",
    "Currently implementing",
    "Experiencing delivery challenges",
    "Reviewing or evaluating performance",
    "Preparing for organisational growth",
    "Other",
];

const timelines = [
    "As soon as possible",
    "Within one month",
    "Within three months",
    "Within six months",
    "More than six months",
    "Timeline is still being determined",
];

const budgetRanges = [
    "Budget not yet determined",
    "Below KES 100,000",
    "KES 100,000 – 500,000",
    "KES 500,001 – 1,000,000",
    "KES 1,000,001 – 5,000,000",
    "Above KES 5,000,000",
    "Prefer to discuss privately",
];

export function ConsultationForm() {
    const [submitted, setSubmitted] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ConsultationFormValues>({
        resolver: zodResolver(consultationSchema),
        defaultValues: {
            fullName: "",
            organisation: "",
            position: "",
            email: "",
            phone: "",
            location: "",
            service: "",
            organisationType: "",
            engagementStage: "",
            timeline: "",
            budgetRange: "",
            preferredContact: "",
            message: "",
            consent: false,
        },
    });

    const buildWhatsAppMessage = (values: ConsultationFormValues) => {
        const selectedService =
            services.find((service) => service.slug === values.service)?.title ?? values.service;

        return [
            "Hello Aidest Consulting Group,",
            "",
            "I would like to request a consultation regarding a potential assignment.",
            "",
            "*CONTACT DETAILS*",
            `Name: ${values.fullName}`,
            `Organisation: ${values.organisation}`,
            `Position: ${values.position || "Not provided"}`,
            `Email: ${values.email}`,
            `Phone: ${values.phone}`,
            `Location: ${values.location}`,
            "",
            "*ORGANISATION INFORMATION*",
            `Organisation type: ${values.organisationType}`,
            `Preferred contact method: ${values.preferredContact}`,
            "",
            "*ASSIGNMENT BRIEF*",
            `Service of interest: ${selectedService}`,
            `Current stage: ${values.engagementStage}`,
            `Expected timeline: ${values.timeline}`,
            `Indicative budget: ${values.budgetRange || "Not provided"}`,
            "",
            "*ASSIGNMENT DESCRIPTION*",
            values.message,
            "",
            "I confirm that the information provided is accurate and may be used by Aidest to assess this consultation request.",
            "",
            "Thank you.",
        ].join("\n");
    };

    const onSubmit = async (values: ConsultationFormValues) => {
        const message = buildWhatsAppMessage(values);

        const whatsappUrl =
            `https://wa.me/${WHATSAPP_NUMBER}` + `?text=${encodeURIComponent(message)}`;

        setSubmitted(true);

        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    };

    const handleReset = () => {
        reset();
        setSubmitted(false);
    };

    return (
        <div className="border-aidest-border shadow-card overflow-hidden rounded-[2rem] border bg-white">
            <div className="bg-aidest-navy px-6 py-7 text-white sm:px-8">
                <div className="flex items-start justify-between gap-5">
                    <div>
                        <p className="text-aidest-lime text-xs font-extrabold tracking-[0.15em] uppercase">
                            Consultation request
                        </p>

                        <h2 className="font-display mt-3 text-2xl font-extrabold sm:text-3xl">
                            Tell us about your organisation and assignment.
                        </h2>

                        <p className="mt-3 max-w-xl text-sm leading-7 text-white/65">
                            Your information will be compiled into a structured WhatsApp message for
                            review before sending.
                        </p>
                    </div>

                    <span className="text-aidest-lime hidden size-12 shrink-0 place-items-center rounded-2xl bg-white/10 sm:grid">
                        <HiOutlineBriefcase className="size-6" aria-hidden="true" />
                    </span>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-6 sm:p-8">
                {submitted && (
                    <div className="mb-7 flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 px-4 py-4 text-sm text-green-800">
                        <HiCheckCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />

                        <div>
                            <p className="font-bold">
                                Your consultation message has been prepared.
                            </p>

                            <p className="mt-1 leading-6">
                                Review the message in WhatsApp and press send to submit your request
                                to Aidest.
                            </p>
                        </div>
                    </div>
                )}

                <fieldset>
                    <legend className="text-aidest-green text-xs font-extrabold tracking-[0.14em] uppercase">
                        Contact details
                    </legend>

                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                        <label className={labelClassName}>
                            <span className="flex items-center gap-2">
                                <HiOutlineUser
                                    className="text-aidest-green size-4"
                                    aria-hidden="true"
                                />
                                Full name
                            </span>

                            <input
                                {...register("fullName")}
                                autoComplete="name"
                                placeholder="Enter your full name"
                                className={fieldClassName}
                            />

                            {errors.fullName && (
                                <span className="text-aidest-danger mt-2 block text-xs">
                                    {errors.fullName.message}
                                </span>
                            )}
                        </label>

                        <label className={labelClassName}>
                            <span className="flex items-center gap-2">
                                <HiOutlineBuildingOffice2
                                    className="text-aidest-green size-4"
                                    aria-hidden="true"
                                />
                                Organisation
                            </span>

                            <input
                                {...register("organisation")}
                                autoComplete="organization"
                                placeholder="Organisation name"
                                className={fieldClassName}
                            />

                            {errors.organisation && (
                                <span className="text-aidest-danger mt-2 block text-xs">
                                    {errors.organisation.message}
                                </span>
                            )}
                        </label>

                        <label className={labelClassName}>
                            <span className="flex items-center gap-2">
                                <HiOutlineIdentification
                                    className="text-aidest-green size-4"
                                    aria-hidden="true"
                                />
                                Position or role
                            </span>

                            <input
                                {...register("position")}
                                autoComplete="organization-title"
                                placeholder="e.g. Programme Manager"
                                className={fieldClassName}
                            />
                        </label>

                        <label className={labelClassName}>
                            <span className="flex items-center gap-2">
                                <HiOutlineEnvelope
                                    className="text-aidest-green size-4"
                                    aria-hidden="true"
                                />
                                Email address
                            </span>

                            <input
                                type="email"
                                {...register("email")}
                                autoComplete="email"
                                placeholder="name@example.com"
                                className={fieldClassName}
                            />

                            {errors.email && (
                                <span className="text-aidest-danger mt-2 block text-xs">
                                    {errors.email.message}
                                </span>
                            )}
                        </label>

                        <label className={labelClassName}>
                            <span className="flex items-center gap-2">
                                <HiOutlinePhone
                                    className="text-aidest-green size-4"
                                    aria-hidden="true"
                                />
                                Phone number
                            </span>

                            <input
                                type="tel"
                                {...register("phone")}
                                autoComplete="tel"
                                placeholder="+254..."
                                className={fieldClassName}
                            />

                            {errors.phone && (
                                <span className="text-aidest-danger mt-2 block text-xs">
                                    {errors.phone.message}
                                </span>
                            )}
                        </label>

                        <label className={labelClassName}>
                            <span className="flex items-center gap-2">
                                <HiOutlineMapPin
                                    className="text-aidest-green size-4"
                                    aria-hidden="true"
                                />
                                Location
                            </span>

                            <input
                                {...register("location")}
                                placeholder="City, county, or country"
                                className={fieldClassName}
                            />

                            {errors.location && (
                                <span className="text-aidest-danger mt-2 block text-xs">
                                    {errors.location.message}
                                </span>
                            )}
                        </label>
                    </div>
                </fieldset>

                <fieldset className="border-aidest-border mt-9 border-t pt-8">
                    <legend className="text-aidest-green text-xs font-extrabold tracking-[0.14em] uppercase">
                        Organisation and assignment
                    </legend>

                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                        <label className={labelClassName}>
                            Organisation type
                            <select {...register("organisationType")} className={fieldClassName}>
                                <option value="">Select organisation type</option>

                                {organisationTypes.map((type) => (
                                    <option key={type} value={type}>
                                        {type}
                                    </option>
                                ))}
                            </select>
                            {errors.organisationType && (
                                <span className="text-aidest-danger mt-2 block text-xs">
                                    {errors.organisationType.message}
                                </span>
                            )}
                        </label>

                        <label className={labelClassName}>
                            Service of interest
                            <select {...register("service")} className={fieldClassName}>
                                <option value="">Select a service</option>

                                {services.map((service) => (
                                    <option key={service.slug} value={service.slug}>
                                        {service.title}
                                    </option>
                                ))}

                                <option value="multidisciplinary-advisory">
                                    Multidisciplinary advisory
                                </option>

                                <option value="not-sure">Not sure yet</option>
                            </select>
                            {errors.service && (
                                <span className="text-aidest-danger mt-2 block text-xs">
                                    {errors.service.message}
                                </span>
                            )}
                        </label>

                        <label className={labelClassName}>
                            Current stage
                            <select {...register("engagementStage")} className={fieldClassName}>
                                <option value="">Select current stage</option>

                                {engagementStages.map((stage) => (
                                    <option key={stage} value={stage}>
                                        {stage}
                                    </option>
                                ))}
                            </select>
                            {errors.engagementStage && (
                                <span className="text-aidest-danger mt-2 block text-xs">
                                    {errors.engagementStage.message}
                                </span>
                            )}
                        </label>

                        <label className={labelClassName}>
                            <span className="flex items-center gap-2">
                                <HiOutlineCalendarDays
                                    className="text-aidest-green size-4"
                                    aria-hidden="true"
                                />
                                Expected timeline
                            </span>

                            <select {...register("timeline")} className={fieldClassName}>
                                <option value="">Select timeline</option>

                                {timelines.map((timeline) => (
                                    <option key={timeline} value={timeline}>
                                        {timeline}
                                    </option>
                                ))}
                            </select>

                            {errors.timeline && (
                                <span className="text-aidest-danger mt-2 block text-xs">
                                    {errors.timeline.message}
                                </span>
                            )}
                        </label>

                        <label className={labelClassName}>
                            <span className="flex items-center gap-2">
                                <HiOutlineCurrencyDollar
                                    className="text-aidest-green size-4"
                                    aria-hidden="true"
                                />
                                Indicative budget
                            </span>

                            <select {...register("budgetRange")} className={fieldClassName}>
                                <option value="">Select budget range</option>

                                {budgetRanges.map((range) => (
                                    <option key={range} value={range}>
                                        {range}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className={labelClassName}>
                            Preferred contact method
                            <select {...register("preferredContact")} className={fieldClassName}>
                                <option value="">Select contact method</option>
                                <option value="WhatsApp">WhatsApp</option>
                                <option value="Phone call">Phone call</option>
                                <option value="Email">Email</option>
                                <option value="Virtual meeting">Virtual meeting</option>
                            </select>
                            {errors.preferredContact && (
                                <span className="text-aidest-danger mt-2 block text-xs">
                                    {errors.preferredContact.message}
                                </span>
                            )}
                        </label>
                    </div>

                    <label className={`${labelClassName} mt-5`}>
                        Tell us about the assignment
                        <textarea
                            rows={8}
                            {...register("message")}
                            placeholder="Describe the organisational challenge, assignment objectives, expected support, key stakeholders, current constraints, and any important background information."
                            className={textareaClassName}
                        />
                        {errors.message && (
                            <span className="text-aidest-danger mt-2 block text-xs">
                                {errors.message.message}
                            </span>
                        )}
                        <span className="text-aidest-muted mt-2 block text-xs leading-5 font-normal">
                            Include sufficient context to help Aidest prepare for a meaningful first
                            discussion.
                        </span>
                    </label>
                </fieldset>

                <label className="bg-aidest-surface text-aidest-muted mt-7 flex items-start gap-3 rounded-2xl px-4 py-4 text-sm leading-6">
                    <input
                        type="checkbox"
                        {...register("consent")}
                        className="accent-aidest-green mt-1 size-4 shrink-0"
                    />

                    <span>
                        I confirm that the information provided is accurate and consent to Aidest
                        using it to assess and respond to this consultation request.
                    </span>
                </label>

                {errors.consent && (
                    <span className="text-aidest-danger mt-2 block text-xs">
                        {errors.consent.message}
                    </span>
                )}

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Button
                        type="submit"
                        size="lg"
                        loading={isSubmitting}
                        leftIcon={<FaWhatsapp className="size-5" aria-hidden="true" />}
                        rightIcon={<HiArrowUpRight className="size-5" aria-hidden="true" />}
                        className="flex-1 bg-[#25D366] text-white hover:bg-[#1fb95a]"
                    >
                        Continue to WhatsApp
                    </Button>

                    <Button type="button" size="lg" variant="outline" onClick={handleReset}>
                        Clear form
                    </Button>
                </div>

                <p className="text-aidest-muted mt-4 text-center text-xs leading-5">
                    Your information is not sent automatically. WhatsApp will open with a prepared
                    message for you to review and send.
                </p>
            </form>
        </div>
    );
}
