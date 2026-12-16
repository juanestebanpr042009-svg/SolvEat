import { getSignInUrl } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";

// Lleva a la persona a la pantalla de entrar de WorkOS.
export async function GET() {
  redirect(await getSignInUrl());
}
