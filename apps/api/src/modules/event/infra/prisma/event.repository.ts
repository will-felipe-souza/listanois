import { prisma } from "@listanois/database";
import {
  CreatedEvent,
  CreateEventInput,
  IEventRepository,
  UpdateEventData
} from "../../domain/repositories/IEventRepository";

function toCreatedEvent(event: {
  id: string;
  name: string;
  date: Date;
  organizationId: string;
  eventGroupId: string | null;
  venueId: string | null;
  createdAt: Date;
  updatedAt: Date;
}): CreatedEvent {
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

    return toCreatedEvent(event);
  }

  async findByIdAndOrganization(id: string, organizationId: string): Promise<CreatedEvent | null> {
    const event = await prisma.event.findFirst({
      where: {
        id,
        organizationId
      }
    });

    return event ? toCreatedEvent(event) : null;
  }

  async update(id: string, _organizationId: string, data: UpdateEventData): Promise<CreatedEvent> {
    const event = await prisma.event.update({
      where: { id },
      data: {
        ...(data.name !== undefined ? { name: data.name } : {}),
        ...(data.date !== undefined ? { date: data.date } : {}),
        ...(data.eventGroupId !== undefined ? { eventGroupId: data.eventGroupId } : {}),
        ...(data.venueId !== undefined ? { venueId: data.venueId } : {})
      }
    });

    return toCreatedEvent(event);
  }
}
