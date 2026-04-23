import { z } from "zod";

export const SECTORS = [
  "Centru",
  "Buiucani",
  "Botanica",
  "Râșcani",
  "Ciocana",
] as const;

export const CONDITIONS = [
  "new_build",
  "modern_repair",
  "lived_in",
  "needs_renovation",
  "shell",
] as const;

export const conditionLabels: Record<(typeof CONDITIONS)[number], string> = {
  new_build: "New build",
  modern_repair: "Modern repair",
  lived_in: "Lived-in",
  needs_renovation: "Needs renovation",
  shell: "Shell condition",
};

export const estimationRequestSchema = z.object({
  surfaceArea: z.coerce
    .number({ invalid_type_error: "Surface area is required." })
    .min(15, "Surface area must be at least 15 m².")
    .max(250, "Surface area must be at most 250 m²."),
  rooms: z.coerce
    .number({ invalid_type_error: "Number of rooms is required." })
    .int("Must be a whole number.")
    .min(1)
    .max(6),
  floor: z.coerce.number().int().min(1).max(25),
  totalFloors: z.coerce.number().int().min(2).max(30),
  constructionYear: z.coerce
    .number()
    .int()
    .min(1950)
    .max(new Date().getFullYear() + 1),
  sector: z.enum(SECTORS),
  condition: z.enum(CONDITIONS),
});

export const estimationResponseSchema = z.object({
  pricePerSqm: z.number(),
  totalPrice: z.number(),
  ciLower: z.number(),
  ciUpper: z.number(),
  xgboost: z.number(),
  catboost: z.number(),
  computedInMs: z.number(),
});

export type EstimationRequest = z.infer<typeof estimationRequestSchema>;
export type EstimationResponse = z.infer<typeof estimationResponseSchema>;
