import { prisma } from "@listanois/database";
import { CreatedEvent, CreateEventInput, IEventRepository } from "../../domain/repositories/IEventRepository";

export class EventRepository implements IEventRepository {
  async existsEventGroupInOrganization(eventGroupId: string, organizationId: string) {
    const eventGroup = await prisma.eventGroup.findFirst({
      where: {
        id: eventGroupId,
        organizationId
      },
      select: {
        id: true
      }
    });

    return Boolean(eventGroup);
  }

  async existsVenueInOrganization(venueId: string, organizationId: string) {
    const venue = await prisma.venue.findFirst({
      where: {
        id: venueId,
        organizationId
      },
      select: {
        id: true
      }
    });

    return Boolean(venue);
  }

  async create(input: CreateEventInput): Promise<CreatedEvent> {
    const event = await prisma.event.create({
      data: input
    });

    return {
      id: event.id,
      name: event.name,
      date: event.date,
      organizationId: event.organizationId,
      eventGroupId: event.eventGroupId,
      venueId: event.venueId,
      createdAt: event.createdAt,
      updatedAt: event.updatedAt
    };
  }
}
