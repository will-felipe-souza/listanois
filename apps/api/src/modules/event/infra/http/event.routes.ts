import { FastifyInstance } from "fastify";
import { authenticate } from "../../../../core/http/authenticate";
import { EventController } from "./event.controller";

export async function eventRoutes(app: FastifyInstance) {
  const controller = new EventController();

  app.addHook("preHandler", authenticate);

  app.post("/", controller.create.bind(controller));
  app.patch("/:id", controller.update.bind(controller));
}
