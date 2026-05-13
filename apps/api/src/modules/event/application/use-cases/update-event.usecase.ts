import type { z } from "zod";
import { NotFoundError } from "../../../../core/http/app-error";
import type { IEventRepository, UpdateEventData } from "../../domain/repositories/IEventRepository";
import { updateEventSchema } from "../../validations/event.schema";

type UpdateEventInput = z.infer<typeof updateEventSchema>;

export class UpdateEventUseCase {
  constructor(private readonly eventRepository: IEventRepository) {}

  async execute(organizationId: string, eventId: string, input: UpdateEventInput) {
    const existing = await this.eventRepository.findByIdAndOrganization(eventId, organizationId);

    if (!existing) {
      throw new NotFoundError("Evento não encontrado.");
    }

    if (input.eventGroupId) {
      const eventGroupExists = await this.eventRepository.existsEventGroupInOrganization(
        input.eventGroupId,
        organizationId
      );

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

    return this.eventRepository.update(eventId, organizationId, input);
  }
}
