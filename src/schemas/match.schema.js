import * as  z from 'zod';

const stageOptions = [
    'Group Stage',
    'Round of 16',
    'Quarter-final',
    'Semi-final',
    'Final',
];

export const matchSchema = z.object({

    homeTeam: z.string()
        .min(2, { message: 'Home Team must be at least 2 characters' }),

    awayTeam: z.string()
        .min(2, { message: 'Away Team must be at least 2 characters' }),

    // homeGoals: z.number()
    //     .int().nonnegative().min(0, { message: 'Home Goals cannot be negative' }),
    homeGoals: z.coerce.number()
        .int()
        .nonnegative().min(0, { message: 'Home Goals cannot be negative' }),

    // awayGoals: z.number()
    //     .int().nonnegative().min(0, { message: 'Away Goals cannot be negative' }),
    awayGoals: z.coerce.number()
        .int()
        .nonnegative().min(0, { message: 'Away Goals cannot be negative' }),

    stage: z.enum(stageOptions, { message: 'Invalid stage' }),

    venue: z.string()
        .min(5, { message: 'Venue must be at least 5 characters' }),

    // date: z.string()
    //     .regex(/^(\d{2})\/(\d{2})\/(\d{4})$/, {
    //         message: 'Date must be in DD/MM/YYYY format',
    //     })
    //     .refine((dateStr) => {
    //         const [day, month, year] = dateStr.split('/').map(Number);
    //         const date = new Date(year, month - 1, day);
    //         return (
    //             date.getFullYear() === year &&
    //             date.getMonth() === month - 1 &&
    //             date.getDate() === day
    //         );
    //     }, { message: 'Invalid date' }),

    // date: z.string({ required_error: "Invalid date" })
    //     // 1. Enforce the DD/MM/YYYY regex structure
    //     .regex(/^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/, {
    //         message: "Invalid date",
    //     })
    //     // 2. Format to YYYY-MM-DD for accurate JS parsing
    //     .transform((val) => {
    //         const [day, month, year] = val.split("/");
    //         return `${year}-${month}-${day}`;
    //     })
    //     // 3. Convert to a real JavaScript Date object
    //     .pipe(z.coerce.date())
    //     // 4. Validate that the date is greater than the current time
    //     .refine((date) => date > new Date(), {
    //         message: "Date must be in the future",
    //     }),

    date: z.string({ required_error: "Invalid date" })
        // 1. Enforce the DD/MM/YYYY regex structure
        .regex(/^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/, {
            message: "Date must be in DD/MM/YYYY format",
        })
        // 2. Validate that it is in the future without changing the output type
        .refine((val) => {
            const [day, month, year] = val.split("/");
            const parsedDate = new Date(`${year}-${month}-${day}`);

            // Return false if date is invalid or in the past
            return !isNaN(parsedDate.getTime()) && parsedDate > new Date();
        }, {
            message: "Date must be in the future",
        }),


    // date: z.string({ required_error: "Invalid date" })
    //     // 1. Strictly match the DD/MM/YYYY regex pattern
    //     .regex(/^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/, {
    //         message: 'Date must be in DD/MM/YYYY format',
    //     })
    //     // 2. Transform "DD/MM/YYYY" to "YYYY-MM-DD" so JS parses it accurately
    //     .transform((val) => {
    //         const [day, month, year] = val.split("/");
    //         return `${year}-${month}-${day}`;
    //     })
    //     // 3. Pipe into Zod's date coercion to return a real Date object
    //     .pipe(z.coerce.date()),


    // imageUrl: z.string()
    //     .regex(
    //         /^https?:\/\//,
    //         { message: 'Image URL must start with http:// or https://' }
    //     ),
    imageUrl: z.string()
        .url({ message: 'Image URL must start with http:// or https://' }),

    description: z.string()
        .min(10, { message: 'Match Report must be at least 10 characters' }),
});