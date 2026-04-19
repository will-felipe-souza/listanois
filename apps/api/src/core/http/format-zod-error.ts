import { ZodError } from "zod";

type FormattedIssue = {
  path: string;
  message: string;
};

export function formatZodError(error: ZodError): { issues: FormattedIssue[] } {
  const issues = error.issues.map((issue) => ({
    path: issue.path.length > 0 ? issue.path.join(".") : "body",
    message: issue.message
  }));

  return { issues };
}
