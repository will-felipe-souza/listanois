import type { FastifyReply } from "fastify";
import { ZodError } from "zod";
import { AppError, ConflictError } from "./app-error";
import { formatZodError } from "./format-zod-error";

export function sendHttpError(reply: FastifyReply, error: unknown) {
  if (error instanceof ZodError) {
    return reply.status(400).send({
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid input data.",
        details: formatZodError(error)
      }
    });
  }

  if (isUniqueConstraintError(error)) {
    const conflictError = new ConflictError("A record with the provided data already exists.");

    return reply.status(conflictError.statusCode).send({
      error: {
        code: conflictError.code,
        message: conflictError.message
      }
    });
  }

  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({
      error: {
        code: error.code,
        message: error.message,
        ...(error.details !== undefined ? { details: error.details } : {})
      }
    });
  }

  requestLogError(reply, error);

  return reply.status(500).send({
    error: {
      code: "INTERNAL_ERROR",
      message: "Internal server error." 
    }
  });
}

function isUniqueConstraintError(error: unknown): error is { code: string } {
  return typeof error === "object" && error !== null && "code" in error && error.code === "P2002";
}

function requestLogError(reply: FastifyReply, error: unknown) {
  if (!reply.log) {
    return;
  }

  if (error instanceof Error) {
    reply.log.error(error);
    return;
  }

  reply.log.error({ error }, "Unexpected non-error throwable");
}
