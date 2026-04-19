import { prisma } from "@listanois/database";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { z } from "zod";
import { UnauthorizedError } from "../../../../core/http/app-error";
import { loginSchema } from "../../validations/auth.schema";

type LoginInput = z.infer<typeof loginSchema>;

export class LoginUseCase {
  async execute({ email, password }: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email },
      include: { memberships: true }
    });
    if (!user) throw new UnauthorizedError("Invalid credentials.");

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) throw new UnauthorizedError("Invalid credentials.");

    const membership = user.memberships[0];
    if (!membership) throw new UnauthorizedError("Invalid credentials.");

    const token = jwt.sign(
      {
        sub: user.id,
        orgId: membership.organizationId
      },
      process.env.JWT_SECRET!,
      { expiresIn: "1d" }
    );

    return { token };
  }
}