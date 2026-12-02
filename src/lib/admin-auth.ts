import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function authorizeAdmin() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return { authorized: false as const, status: 401 as const, error: "Please sign in." };
  }

  const role = (session.user as { role?: string }).role;
  if (role !== "ADMIN") {
    return { authorized: false as const, status: 403 as const, error: "Admin access required." };
  }

  const userId = (session.user as { id?: unknown }).id;
  if (typeof userId !== "string" || !userId) {
    return { authorized: false as const, status: 401 as const, error: "Please sign in again." };
  }

  return { authorized: true as const, userId };
}
