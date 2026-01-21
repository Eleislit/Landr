"use client"

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { jobInfoSchema } from "../schemas";


export const JobExperienceLevel = {
  ENTRY: "junior",
  MID: "mid",
  SENIOR: "senior",
} as const;

export type JobExperienceLevelType = typeof JobExperienceLevel[keyof typeof JobExperienceLevel];

    

type JobInfoFormValues = z.infer<typeof jobInfoSchema>;

export function JobInfoForm() {
    const form = useForm<JobInfoFormValues>({
        resolver: zodResolver(jobInfoSchema),
        defaultValues: {
            name: "",
            jobTitle: "",
            experienceLevel: undefined,
            description: "",
        },
    });

    function onSubmit(values: JobInfoFormValues) {
        // Handle form submission
        console.log(values);
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                                <Input placeholder="Enter your name" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <FormField
                        control={form.control}
                        name="jobTitle"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Job Title (Optional)</FormLabel>
                                <FormControl>
                                    <Input placeholder="Enter job title" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="experienceLevel"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Experience Level (Optional)</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select experience level" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value={JobExperienceLevel.ENTRY}>Entry Level</SelectItem>
                                        <SelectItem value={JobExperienceLevel.MID}>Mid Level</SelectItem>
                                        <SelectItem value={JobExperienceLevel.SENIOR}>Senior Level</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Enter description" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <Button type="submit">Submit</Button>
            </form>
        </Form>
    );
}