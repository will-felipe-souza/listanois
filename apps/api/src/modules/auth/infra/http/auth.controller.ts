import { FastifyReply, FastifyRequest } from "fastify";
import { RegisterUseCase } from "../../application/use-cases/register.usecase";
import { LoginUseCase } from "../../application/use-cases/login.usecase";
import { registerSchema, loginSchema } from "../../validations/auth.schema";

export class AuthController {
  async register(request: FastifyRequest, reply: FastifyReply) {
    const data = registerSchema.parse(request.body);

    const useCase = new RegisterUseCase();
    const result = await useCase.execute(data);

    return reply.send(result);
  }

  async login(request: FastifyRequest, reply: FastifyReply) {
    const data = loginSchema.parse(request.body);

    const useCase = new LoginUseCase();
    const result = await useCase.execute(data);

    return reply.send(result);
  }
}