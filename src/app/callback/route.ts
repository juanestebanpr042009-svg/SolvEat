import { handleAuth } from "@workos-inc/authkit-nextjs";

// WorkOS devuelve aquí a la persona después de entrar con Google.
export const GET = handleAuth({ returnPathname: "/mi-cuenta" });
