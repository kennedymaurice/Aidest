import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import {
    HiArrowUpRight,
    HiCheckCircle,
    HiOutlineBuildingOffice2,
    HiOutlineChatBubbleLeftRight,
    HiOutlineEnvelope,
    HiOutlineIdentification,
    HiOutlineMapPin,
    HiOutlinePhone,
    HiOutlineUser,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";
import { useForm } from "react-hook-form";

import { Button } from "@/components/common/Button";
import { contactSchema, type ContactFormValues } from "@/schemas/contactSchema";

const WHATSAPP_NUMBER = "254714686134";

const fieldClassName =
    "mt-2 min-h-12 w-full rounded-2xl border border-aidest-border bg-white px-4 text-aidest-ink outline-none transition placeholder:text-aidest-subtle focus:border-aidest-blue focus:ring-4 focus:ring-aidest-blue/10";

const textareaClassName =
    "mt-2 w-full resize-y rounded-2xl border border-aidest-border bg-white px-4 py-3 text-aidest-ink outline-none transition placeholder:text-aidest-subtle focus:border-aidest-blue focus:ring-4 focus:ring-aidest-blue/10";

const labelClassName = "block text-sm font-bold text-aidest-navy";

const enquiryTypes = [
    "General enquiry",
    "Partnership or collaboration",
    "Supplier or service-provider enquiry",
    "Media or speaking enquiry",
    "Careers or professional network",
    "Request for company information",
    "Feedback or complaint",
    "Other",
];

const preferredContactMethods = ["WhatsApp", "Phone call", "Email", "Virtual meeting"];

export function ContactForm() {
    const [submitted, setSubmitted] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            fullName: "",
            organisation: "",
            email: "",
            phone: "",
            location: "",
            enquiryType: "",
            subject: "",
            preferredContact: "",
            message: "",
            consent: false,
        },
    });

    const buildWhatsAppMessage = (values: ContactFormValues) => {
        return [
            "Hello Aidest Consulting Group,",
            "",
            "I would like to contact Aidest regarding the enquiry below.",
            "",
            "*CONTACT DETAILS*",
            `Name: ${values.fullName}`,
            `Organisation: ${values.organisation || "Not provided"}`,
            `Email: ${values.email}`,
            `Phone: ${values.phone}`,
            `Location: ${values.location || "Not provided"}`,
            "",
            "*ENQUIRY DETAILS*",
            `Enquiry type: ${values.enquiryType}`,
            `Subject: ${values.subject}`,
            `Preferred contact method: ${values.preferredContact}`,
            "",
            "*MESSAGE*",
            values.message,
            "",
            "I confirm that the information provided is accurate and may be used by Aidest to respond to this enquiry.",
            "",
            "Thank you.",
        ].join("\n");
    };

    const onSubmit = async (values: ContactFormValues) => {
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
                            Contact form
                        </p>

                        <h2 className="font-display mt-3 text-2xl font-extrabold sm:text-3xl">
                            Send Aidest a direct message.
                        </h2>

                        <p className="mt-3 max-w-xl text-sm leading-7 text-white/65">
                            Complete the form and your enquiry will be prepared as a structured
                            WhatsApp message for you to review before sending.
                        </p>
                    </div>

                    <span className="text-aidest-lime hidden size-12 shrink-0 place-items-center rounded-2xl bg-white/10 sm:grid">
                        <HiOutlineChatBubbleLeftRight className="size-6" aria-hidden="true" />
                    </span>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-6 sm:p-8">
                {submitted && (
                    <div className="mb-7 flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 px-4 py-4 text-sm text-green-800">
                        <HiCheckCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />

                        <div>
                            <p className="font-bold">Your message has been prepared.</p>

                            <p className="mt-1 leading-6">
                                Review it in WhatsApp and press send to deliver your enquiry to
                                Aidest.
                            </p>
                        </div>
                    </div>
                )}

                <fieldset>
                    <legend className="text-aidest-green text-xs font-extrabold tracking-[0.14em] uppercase">
                        Your details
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
                                placeholder="Organisation name, if applicable"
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

                        <label className={`${labelClassName} sm:col-span-2`}>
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
                        </label>
                    </div>
                </fieldset>

                <fieldset className="border-aidest-border mt-9 border-t pt-8">
                    <legend className="text-aidest-green text-xs font-extrabold tracking-[0.14em] uppercase">
                        Enquiry information
                    </legend>

                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                        <label className={labelClassName}>
                            <span className="flex items-center gap-2">
                                <HiOutlineIdentification
                                    className="text-aidest-green size-4"
                                    aria-hidden="true"
                                />
                                Nature of enquiry
                            </span>

                            <select {...register("enquiryType")} className={fieldClassName}>
                                <option value="">Select enquiry type</option>

                                {enquiryTypes.map((type) => (
                                    <option key={type} value={type}>
                                        {type}
                                    </option>
                                ))}
                            </select>

                            {errors.enquiryType && (
                                <span className="text-aidest-danger mt-2 block text-xs">
                                    {errors.enquiryType.message}
                                </span>
                            )}
                        </label>

                        <label className={labelClassName}>
                            Preferred contact method
                            <select {...register("preferredContact")} className={fieldClassName}>
                                <option value="">Select contact method</option>

                                {preferredContactMethods.map((method) => (
                                    <option key={method} value={method}>
                                        {method}
                                    </option>
                                ))}
                            </select>
                            {errors.preferredContact && (
                                <span className="text-aidest-danger mt-2 block text-xs">
                                    {errors.preferredContact.message}
                                </span>
                            )}
                        </label>
                    </div>

                    <label className={`${labelClassName} mt-5`}>
                        Subject
                        <input
                            {...register("subject")}
                            placeholder="Brief subject of your enquiry"
                            className={fieldClassName}
                        />
                        {errors.subject && (
                            <span className="text-aidest-danger mt-2 block text-xs">
                                {errors.subject.message}
                            </span>
                        )}
                    </label>

                    <label className={`${labelClassName} mt-5`}>
                        Message
                        <textarea
                            rows={7}
                            {...register("message")}
                            placeholder="Provide the relevant background, your enquiry, and any action or response you are requesting from Aidest."
                            className={textareaClassName}
                        />
                        {errors.message && (
                            <span className="text-aidest-danger mt-2 block text-xs">
                                {errors.message.message}
                            </span>
                        )}
                        <span className="text-aidest-muted mt-2 block text-xs leading-5 font-normal">
                            For consulting assignments, use the consultation request form so you can
                            provide a more complete brief.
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
                        using it to respond to this enquiry.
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
                    Your message is not sent automatically. WhatsApp will open with a prepared
                    message for you to review and send.
                </p>
            </form>
        </div>
    );
}
