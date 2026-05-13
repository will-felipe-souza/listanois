import { FastifyReply, FastifyRequest } from "fastify";
import { CreateEventUseCase } from "../../application/use-cases/create-event.usecase";
import { UpdateEventUseCase } from "../../application/use-cases/update-event.usecase";
import { EventRepository } from "../prisma/event.repository";
import { createEventSchema, eventIdParamsSchema, updateEventSchema } from "../../validations/event.schema";

export class EventController {
  async create(request: FastifyRequest, reply: FastifyReply) {
    const data = createEventSchema.parse(request.body);

    const repository = new EventRepository();
    const useCase = new CreateEventUseCase(repository);
    const result = await useCase.execute(request.auth.organizationId, data);

    return reply.status(201).send(result);
  }

  async update(request: FastifyRequest, reply: FastifyReply) {
    const { id } = eventIdParamsSchema.parse(request.params);
    const data = updateEventSchema.parse(request.body);

    const repository = new EventRepository();
    const useCase = new UpdateEventUseCase(repository);
    const result = await useCase.execute(request.auth.organizationId, id, data);

    return reply.status(200).send(result);
  }
}
