import type { z } from "zod";
import { NotFoundError } from "../../../../core/http/app-error";
import { IEventRepository } from "../../domain/repositories/IEventRepository";
import { createEventSchema } from "../../validations/event.schema";

type CreateEventInput = z.infer<typeof createEventSchema>;

export class CreateEventUseCase {
  constructor(private readonly eventRepository: IEventRepository) {}

  async execute(organizationId: string, input: CreateEventInput) {

    if (input.eventGroupId) {
      const eventGroupExists = await this.eventRepository.existsEventGroupInOrganization(input.eventGroupId, organizationId);

      if (!eventGroupExists) {
        throw new NotFoundError("EventGroup não encontrado.");
      }
    }

    if (input.venueId) {
      const venueExists = await this.eventRepository.existsVenueInOrganization(input.venueId, organizationId);

      if (!venueExists) {
        throw new NotFoundError("Venue não encontrado.");
      }
    }

    return this.eventRepository.create({
      name: input.name,
      date: input.date,
      organizationId,
      eventGroupId: input.eventGroupId,
      venueId: input.venueId
    });
  }
}
