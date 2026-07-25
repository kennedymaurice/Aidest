import { z } from "zod";

export const contactSchema = z.object({
    fullName: z.string().trim().min(2, "Please enter your full name."),

    organisation: z.string().trim().optional(),

    email: z.string().trim().email("Please enter a valid email address."),

    phone: z.string().trim().min(7, "Please enter a valid phone number."),

    location: z.string().trim().optional(),

    enquiryType: z.string().trim().min(1, "Please select the nature of your enquiry."),

    subject: z.string().trim().min(3, "Please enter a subject."),

    preferredContact: z.string().trim().min(1, "Please select your preferred contact method."),

    message: z.string().trim().min(30, "Please provide a little more detail."),

    consent: z.boolean().refine((value) => value, {
        message: "Please confirm that the information provided is accurate.",
    }),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
