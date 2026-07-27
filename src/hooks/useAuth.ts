import { useAccess } from "@/hooks/useAccess";

export type UserRole = "admin" | "student" | "demo_user" | "bootcamp_student" | null;

export const useAuth = () => {
  const access = useAccess();
  const role = access.role as UserRole;
  const isStudent = role === "student" || role === "demo_user" || role === "bootcamp_student";

  return {
    user: access.user,
    session: access.session,
    loading: access.loading,

    role,
    roleLoading: access.profileLoading,
    roleFetched: !access.profileLoading,
    roleError: null,

    signIn: access.signIn,
    signOut: access.signOut,

    isAdmin: access.isAdmin,
    isRoot: access.isRoot,
    isStudent,
    isAuthenticated: access.isAuthenticated,
  };
};
