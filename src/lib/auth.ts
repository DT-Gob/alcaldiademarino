import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET || "your-default-secret";

interface UserPayload {
  id: string;
  username: string;
  iat: number;
  exp: number;
}

/**
 * Verifica el token de autenticación desde las cookies.
 * @returns El payload del usuario si el token es válido, de lo contrario null.
 */
export async function verifyAuth() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) {
    return null;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as UserPayload;
    return decoded;
  } catch (error) {
    console.error("Error al verificar el token:", error);
    return null;
  }
}
