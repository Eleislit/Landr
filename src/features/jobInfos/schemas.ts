import { experienceLevels } from "@/drizzle/schema";
import  z  from "zod";



export const jobInfoSchema = z.object({
    name: z.string().min(1, "Name is required").min(2, "Name must be at least 2 characters"),
    jobTitle: z.string().optional(),
    experienceLevel: z.enum(experienceLevels).optional(),
    description: z.string().min(1, "Description is required").min(10, "Description must be at least 10 characters"),
});