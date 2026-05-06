import { FastifyReply, FastifyRequest } from "fastify";
import jwt from "jsonwebtoken";
import { UnauthorizedError } from "./app-error";

type TokenPayload = {
  sub?: string;
  orgId?: string;
};

export async function authenticate(request: FastifyRequest, _reply: FastifyReply) {
  const authorization = request.headers.authorization;

  if (!authorization) {
    throw new UnauthorizedError("Missing authentication token.");
  }

  const [scheme, token] = authorization.split(" ");

  if (scheme !== "Bearer" || !token) {
    throw new UnauthorizedError("Invalid authentication token.");
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new UnauthorizedError("Invalid authentication token.");
  }

  let payload: TokenPayload;

  try {
    payload = jwt.verify(token, secret) as TokenPayload;
  } catch {
    throw new UnauthorizedError("Invalid authentication token.");
  }

  if (!payload.sub || !payload.orgId) {
    throw new UnauthorizedError("Invalid authentication token.");
  }

  request.auth = {
    userId: payload.sub,
    organizationId: payload.orgId
  };
}
