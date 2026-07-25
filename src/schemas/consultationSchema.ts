import { z } from "zod";

export const consultationSchema = z.object({
    fullName: z.string().trim().min(2, "Please enter your full name."),

    organisation: z.string().trim().min(2, "Please enter your organisation's name."),

    position: z.string().trim().optional(),

    email: z.string().trim().email("Please enter a valid email address."),

    phone: z.string().trim().min(7, "Please enter a valid phone number."),

    location: z.string().trim().min(2, "Please enter your location."),

    service: z.string().trim().min(1, "Please select a service."),

    organisationType: z.string().trim().min(1, "Please select your organisation type."),

    engagementStage: z.string().trim().min(1, "Please indicate the current stage."),

    timeline: z.string().trim().min(1, "Please select an expected timeline."),

    budgetRange: z.string().trim().optional(),

    preferredContact: z.string().trim().min(1, "Please select a preferred contact method."),

    message: z.string().trim().min(50, "Please provide more information about the assignment."),

    consent: z.boolean().refine((value) => value, {
        message: "Please confirm that the information provided is accurate.",
    }),
});

export type ConsultationFormValues = z.infer<typeof consultationSchema>;
