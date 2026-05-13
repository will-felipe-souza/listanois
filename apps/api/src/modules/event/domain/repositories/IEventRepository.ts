export type CreateEventInput = {
  name: string;
  date: Date;
  organizationId: string;
  eventGroupId?: string;
  venueId?: string;
};

export type CreatedEvent = {
  id: string;
  name: string;
  date: Date;
  organizationId: string;
  eventGroupId: string | null;
  venueId: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export interface IEventRepository {
  existsEventGroupInOrganization(eventGroupId: string, organizationId: string): Promise<boolean>;
  existsVenueInOrganization(venueId: string, organizationId: string): Promise<boolean>;
  create(input: CreateEventInput): Promise<CreatedEvent>;
}
