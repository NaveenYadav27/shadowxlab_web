// Invisible component that activates page view tracking
import { usePageTracker } from "@/hooks/usePageTracker";

export const PageTracker = () => {
  usePageTracker();
  return null;
};
