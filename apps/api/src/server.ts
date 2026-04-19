import Fastify from "fastify";
import { sendHttpError } from "./core/http/send-http-error";
import { authRoutes } from "./modules/auth/infra/http/auth.routes";

const app = Fastify();

app.setErrorHandler((error, _request, reply) => {
  sendHttpError(reply, error);
});

app.register(authRoutes, {
  prefix: "/auth"
});

app.listen({ port: 3333 }).then(() => {
  console.log("🚀 Server running on http://localhost:3333");
});