import { useState, type ComponentProps } from "react";
import {
    HiArrowUpRight,
    HiCheckCircle,
    HiOutlineBriefcase,
    HiOutlineCalendarDays,
    HiOutlineEnvelope,
    HiOutlineIdentification,
    HiOutlineLink,
    HiOutlineMapPin,
    HiOutlinePhone,
    HiOutlineUser,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";

import { Button } from "@/components/common/Button";

const WHATSAPP_NUMBER = "254714686134";

const fieldClassName =
    "mt-2 min-h-12 w-full rounded-2xl border border-aidest-border bg-white px-4 text-aidest-ink outline-none transition placeholder:text-aidest-subtle focus:border-aidest-blue focus:ring-4 focus:ring-aidest-blue/10";

const textareaClassName =
    "mt-2 w-full resize-y rounded-2xl border border-aidest-border bg-white px-4 py-3 text-aidest-ink outline-none transition placeholder:text-aidest-subtle focus:border-aidest-blue focus:ring-4 focus:ring-aidest-blue/10";

const labelClassName = "block text-sm font-bold text-aidest-navy";

interface CareerFormData {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    expertise: string;
    experience: string;
    linkedin: string;
    availability: string;
    engagementType: string;
    summary: string;
}

const initialFormData: CareerFormData = {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    expertise: "",
    experience: "",
    linkedin: "",
    availability: "",
    engagementType: "",
    summary: "",
};

export function CareerApplicationForm() {
    const [formData, setFormData] = useState<CareerFormData>(initialFormData);
    const [submitted, setSubmitted] = useState(false);

    const updateField = (field: keyof CareerFormData, value: string) => {
        setFormData((current) => ({
            ...current,
            [field]: value,
        }));

        if (submitted) {
            setSubmitted(false);
        }
    };

    const buildWhatsAppMessage = () => {
        return [
            "Hello Aidest Consulting Group,",
            "",
            "I would like to submit an expression of interest for professional, associate, or project-based opportunities.",
            "",
            "*PERSONAL DETAILS*",
            `Name: ${formData.fullName}`,
            `Email: ${formData.email}`,
            `Phone: ${formData.phone || "Not provided"}`,
            `Location: ${formData.location}`,
            "",
            "*PROFESSIONAL PROFILE*",
            `Area of expertise: ${formData.expertise}`,
            `Years of experience: ${formData.experience}`,
            `Preferred engagement: ${formData.engagementType}`,
            `Availability: ${formData.availability}`,
            `LinkedIn/Profile: ${formData.linkedin || "Not provided"}`,
            "",
            "*PROFESSIONAL SUMMARY*",
            formData.summary,
            "",
            "I understand that this is an expression of interest and not a confirmation of employment or engagement.",
            "",
            "Thank you.",
        ].join("\n");
    };

    const handleSubmit: NonNullable<ComponentProps<"form">["onSubmit"]> = (event) => {
        event.preventDefault();

        const message = buildWhatsAppMessage();
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

        setSubmitted(true);
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    };

    return (
        <div className="border-aidest-border shadow-card overflow-hidden rounded-[2rem] border bg-white">
            <div className="bg-aidest-navy px-6 py-7 text-white sm:px-8">
                <div className="flex items-start justify-between gap-5">
                    <div>
                        <p className="text-aidest-lime text-xs font-extrabold tracking-[0.15em] uppercase">
                            Expression of interest
                        </p>

                        <h2 className="font-display mt-3 text-2xl font-extrabold sm:text-3xl">
                            Professional profile submission
                        </h2>

                        <p className="mt-3 max-w-xl text-sm leading-7 text-white/65">
                            Complete the form and your details will be compiled into a
                            WhatsApp-ready message for review before sending.
                        </p>
                    </div>

                    <span className="text-aidest-lime hidden size-12 shrink-0 place-items-center rounded-2xl bg-white/10 sm:grid">
                        <HiOutlineBriefcase className="size-6" aria-hidden="true" />
                    </span>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-8">
                {submitted && (
                    <div className="mb-7 flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 px-4 py-4 text-sm text-green-800">
                        <HiCheckCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />

                        <div>
                            <p className="font-bold">Your WhatsApp message has been prepared.</p>
                            <p className="mt-1 leading-6">
                                Review the message in WhatsApp and press send to submit it to
                                Aidest.
                            </p>
                        </div>
                    </div>
                )}

                <fieldset>
                    <legend className="text-aidest-green text-xs font-extrabold tracking-[0.14em] uppercase">
                        Personal details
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
                                name="fullName"
                                value={formData.fullName}
                                onChange={(event) => updateField("fullName", event.target.value)}
                                required
                                autoComplete="name"
                                placeholder="Enter your full name"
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
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={(event) => updateField("email", event.target.value)}
                                required
                                autoComplete="email"
                                placeholder="name@example.com"
                                className={fieldClassName}
                            />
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
                                name="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={(event) => updateField("phone", event.target.value)}
                                autoComplete="tel"
                                placeholder="+254..."
                                className={fieldClassName}
                            />
                        </label>

                        <label className={labelClassName}>
                            <span className="flex items-center gap-2">
                                <HiOutlineMapPin
                                    className="text-aidest-green size-4"
                                    aria-hidden="true"
                                />
                                Current location
                            </span>

                            <input
                                name="location"
                                value={formData.location}
                                onChange={(event) => updateField("location", event.target.value)}
                                required
                                placeholder="City, county, or country"
                                className={fieldClassName}
                            />
                        </label>
                    </div>
                </fieldset>

                <fieldset className="border-aidest-border mt-9 border-t pt-8">
                    <legend className="text-aidest-green text-xs font-extrabold tracking-[0.14em] uppercase">
                        Professional information
                    </legend>

                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                        <label className={labelClassName}>
                            <span className="flex items-center gap-2">
                                <HiOutlineIdentification
                                    className="text-aidest-green size-4"
                                    aria-hidden="true"
                                />
                                Area of expertise
                            </span>

                            <input
                                name="expertise"
                                value={formData.expertise}
                                onChange={(event) => updateField("expertise", event.target.value)}
                                required
                                placeholder="e.g. Procurement, M&E, Public Health"
                                className={fieldClassName}
                            />
                        </label>

                        <label className={labelClassName}>
                            <span className="flex items-center gap-2">
                                <HiOutlineBriefcase
                                    className="text-aidest-green size-4"
                                    aria-hidden="true"
                                />
                                Years of experience
                            </span>

                            <select
                                name="experience"
                                value={formData.experience}
                                onChange={(event) => updateField("experience", event.target.value)}
                                required
                                className={fieldClassName}
                            >
                                <option value="" disabled>
                                    Select experience
                                </option>
                                <option value="Less than 2 years">Less than 2 years</option>
                                <option value="2–5 years">2–5 years</option>
                                <option value="6–10 years">6–10 years</option>
                                <option value="11–15 years">11–15 years</option>
                                <option value="More than 15 years">More than 15 years</option>
                            </select>
                        </label>

                        <label className={labelClassName}>
                            <span className="flex items-center gap-2">
                                <HiOutlineUser
                                    className="text-aidest-green size-4"
                                    aria-hidden="true"
                                />
                                Preferred engagement
                            </span>

                            <select
                                name="engagementType"
                                value={formData.engagementType}
                                onChange={(event) =>
                                    updateField("engagementType", event.target.value)
                                }
                                required
                                className={fieldClassName}
                            >
                                <option value="" disabled>
                                    Select engagement type
                                </option>
                                <option value="Associate consultant">Associate consultant</option>
                                <option value="Project-based consultant">
                                    Project-based consultant
                                </option>
                                <option value="Subject-matter specialist">
                                    Subject-matter specialist
                                </option>
                                <option value="Research or field assignment">
                                    Research or field assignment
                                </option>
                                <option value="Internship or graduate opportunity">
                                    Internship or graduate opportunity
                                </option>
                                <option value="Open to suitable opportunities">
                                    Open to suitable opportunities
                                </option>
                            </select>
                        </label>

                        <label className={labelClassName}>
                            <span className="flex items-center gap-2">
                                <HiOutlineCalendarDays
                                    className="text-aidest-green size-4"
                                    aria-hidden="true"
                                />
                                Availability
                            </span>

                            <select
                                name="availability"
                                value={formData.availability}
                                onChange={(event) =>
                                    updateField("availability", event.target.value)
                                }
                                required
                                className={fieldClassName}
                            >
                                <option value="" disabled>
                                    Select availability
                                </option>
                                <option value="Immediately available">Immediately available</option>
                                <option value="Available within one month">
                                    Available within one month
                                </option>
                                <option value="Available for short assignments">
                                    Available for short assignments
                                </option>
                                <option value="Available part-time">Available part-time</option>
                                <option value="Available remotely">Available remotely</option>
                                <option value="Availability depends on assignment">
                                    Depends on assignment
                                </option>
                            </select>
                        </label>
                    </div>

                    <label className={`${labelClassName} mt-5`}>
                        <span className="flex items-center gap-2">
                            <HiOutlineLink
                                className="text-aidest-green size-4"
                                aria-hidden="true"
                            />
                            LinkedIn or professional profile
                        </span>

                        <input
                            name="linkedin"
                            type="url"
                            value={formData.linkedin}
                            onChange={(event) => updateField("linkedin", event.target.value)}
                            placeholder="https://www.linkedin.com/in/..."
                            className={fieldClassName}
                        />
                    </label>

                    <label className={`${labelClassName} mt-5`}>
                        Professional summary
                        <textarea
                            name="summary"
                            rows={7}
                            value={formData.summary}
                            onChange={(event) => updateField("summary", event.target.value)}
                            required
                            minLength={80}
                            placeholder="Briefly describe your qualifications, professional experience, strongest capabilities, sectors worked in, and the contribution you could make to Aidest assignments."
                            className={textareaClassName}
                        />
                        <span className="text-aidest-muted mt-2 block text-xs leading-5 font-normal">
                            Include enough information to help Aidest understand your professional
                            background and suitability.
                        </span>
                    </label>
                </fieldset>

                <label className="bg-aidest-surface text-aidest-muted mt-7 flex items-start gap-3 rounded-2xl px-4 py-4 text-sm leading-6">
                    <input
                        type="checkbox"
                        required
                        className="accent-aidest-green mt-1 size-4 shrink-0"
                    />

                    <span>
                        I confirm that the information provided is accurate and understand that this
                        is an expression of interest, not a guarantee of employment or engagement.
                    </span>
                </label>

                <Button
                    type="submit"
                    size="lg"
                    fullWidth
                    leftIcon={<FaWhatsapp className="size-5" aria-hidden="true" />}
                    rightIcon={<HiArrowUpRight className="size-5" aria-hidden="true" />}
                    className="mt-7 bg-[#25D366] text-white hover:bg-[#1fb95a]"
                >
                    Continue to WhatsApp
                </Button>

                <p className="text-aidest-muted mt-4 text-center text-xs leading-5">
                    Your information is not sent automatically. WhatsApp will open with a prepared
                    message for you to review and send.
                </p>
            </form>
        </div>
    );
}
