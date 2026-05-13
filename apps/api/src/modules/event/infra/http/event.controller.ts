import { FastifyReply, FastifyRequest } from "fastify";
import { CreateEventUseCase } from "../../application/use-cases/create-event.usecase";
import { EventRepository } from "../prisma/event.repository";
import { createEventSchema } from "../../validations/event.schema";

export class EventController {
  async create(request: FastifyRequest, reply: FastifyReply) {
    const data = createEventSchema.parse(request.body);

    const repository = new EventRepository();
    const useCase = new CreateEventUseCase(repository);
    const result = await useCase.execute(request.auth.organizationId, data);

    return reply.status(201).send(result);
  }
}
