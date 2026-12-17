import { authkitProxy } from "@workos-inc/authkit-nextjs";

// El portero (WorkOS) revisa la sesión en estas páginas.
export default authkitProxy();

export const config = { matcher: ["/", "/food-list", "/mi-cuenta", "/mi-semana", "/mi-semana/compras", "/admin"] };
