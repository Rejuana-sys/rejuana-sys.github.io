import { protectedRoutes } from "@/resources";
import { isProtectedPath } from "@/utils/protectedPath";

export async function canViewPath(path: string): Promise<boolean> {
  return !isProtectedPath(path, protectedRoutes);
}
