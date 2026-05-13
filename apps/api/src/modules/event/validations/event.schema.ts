import { z } from "zod";

export const createEventSchema = z.object({
  name: z.string().min(2),
  date: z.coerce.date(),
  eventGroupId: z.uuid().optional(),
  venueId: z.uuid().optional()
})
.strict();
