import Fastify from "fastify";
import { authRoutes } from "./modules/auth/infra/http/auth.routes";

const app = Fastify();

app.register(authRoutes, {
  prefix: "/auth"
});

app.listen({ port: 3333 }).then(() => {
  console.log("🚀 Server running on http://localhost:3333");
});