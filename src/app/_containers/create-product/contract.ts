import { createContract } from "@/lib/create-contract";
import { Signal } from "@preact/signals-react";
import * as z from "zod"

export const formSchema = z.object({
    title: z
        .string()
        .min(5, "Bug title must be at least 5 characters.")
        .max(32, "Bug title must be at most 32 characters."),
    description: z
        .string()
        .min(20, "Description must be at least 20 characters.")
        .max(100, "Description must be at most 100 characters."),
})


export type CreateProductEvents = {
    submit: (data: z.infer<typeof formSchema>) => Promise<void>;
    saveDraft: (data: z.infer<typeof formSchema>) => void;
}

export const { useContract, useEvents, Provider } = createContract<{}, CreateProductEvents>("CreateProduct");