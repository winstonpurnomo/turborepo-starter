import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@workos-inc/authkit-react";
import z from "zod";

const searchSchema = z.object({
  context: z.string().optional(),
});

export const Route = createFileRoute("/login")({
  component: RouteComponent,
  validateSearch: searchSchema,
});

function RouteComponent() {
  const { signIn } = useAuth();
  const { context } = Route.useSearch();
  signIn({ context });
  return null;
}
