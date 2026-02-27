// ============================================================================
// ROOT SUPER-ADMIN — Runtime-only detection (NEVER stored in DB)
// ============================================================================

const ROOT_EMAILS: readonly string[] = [
  "nkyadav@shadowxlab.com",
  "naveenessence@outlook.com",
];

/**
 * Returns true if the given email belongs to a root super-admin.
 * This is a runtime-only check — root status is NEVER persisted in any table.
 */
export const isRootSuperAdmin = (email: string | undefined | null): boolean => {
  if (!email) return false;
  return ROOT_EMAILS.includes(email.toLowerCase().trim());
};
