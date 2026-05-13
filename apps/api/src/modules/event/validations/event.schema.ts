import { z } from "zod";

export const createEventSchema = z.object({
  name: z.string().min(2),
  date: z.coerce.date(),
  eventGroupId: z.uuid().optional(),
  venueId: z.uuid().optional()
})
.strict();

export const eventIdParamsSchema = z.object({
  id: z.uuid()
});

export const updateEventSchema = z
  .object({
    name: z.string().min(2).optional(),
    date: z
      .union([z.null(), z.coerce.date()])
      .optional()
      .refine((value) => value !== null, {
        message: "The date field cannot be null."
      }),
    eventGroupId: z.union([z.uuid(), z.null()]).optional(),
    venueId: z.union([z.uuid(), z.null()]).optional()
  })
  .strict()
  .refine((body) => Object.keys(body).length > 0, {
    message: "Provide at least one field to update."
  });
