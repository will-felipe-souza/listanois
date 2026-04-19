import { prisma } from "@listanois/database";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { z } from "zod";
import { ConflictError } from "../../../../core/http/app-error";
import { registerSchema } from "../../validations/auth.schema";

type RegisterInput = z.infer<typeof registerSchema>;

export class RegisterUseCase {
  async execute({ name, email, password, organizationName }: RegisterInput) {
    const userExists = await prisma.user.findUnique({
      where: { email }
    });

    if (userExists) {
      throw new ConflictError("A user with this email already exists.");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const organization = await prisma.organization.create({
      data: { name: organizationName }
    });

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword
      }
    });

    await prisma.membership.create({
      data: {
        userId: user.id,
        organizationId: organization.id,
        role: "ADMIN"
      }
    });

    const token = jwt.sign(
      {
        sub: user.id,
        orgId: organization.id
      },
      process.env.JWT_SECRET!,
      { expiresIn: "1d" }
    );

    return { token };
  }
}