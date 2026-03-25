// ================================================================
// Module Route Utilities
// Determines correct route based on module ID ranges
// ================================================================

export type CourseType = 'soc' | 'ccna' | 'cissp' | 'ceh' | 'itsm' | 'linux' | 'blockchain' | 'enterprise_ops' | 'unknown';

// ID ranges (documented across the codebase)
// SOC: 1–19 (historically small IDs)
// CCNA: 101–115
// CISSP: 201–208 (reserved)
// CEH: 301–312 (reserved)
// ITSM: 401–410
export const getCourseFromModuleId = (moduleId: number): CourseType => {
  if (moduleId >= 701 && moduleId <= 799) return 'enterprise_ops';
  if (moduleId >= 601 && moduleId <= 699) return 'blockchain';
  if (moduleId >= 501 && moduleId <= 599) return 'linux';
  if (moduleId >= 401 && moduleId <= 499) return 'itsm';
  if (moduleId >= 301 && moduleId <= 399) return 'ceh';
  if (moduleId >= 201 && moduleId <= 299) return 'cissp';
  if (moduleId >= 101 && moduleId <= 199) return 'ccna';
  if (moduleId >= 1 && moduleId <= 99) return 'soc';
  return 'unknown';
};

/**
 * Get the correct route path for a module.
 * For courses without a dedicated module detail page yet, we fall back to /curriculum.
 */
export const getModuleRoute = (moduleId: number): string => {
  const course = getCourseFromModuleId(moduleId);

  switch (course) {
    case 'ccna':
      return `/ccna/modules/${moduleId}`;
    case 'itsm':
      return `/itsm/modules/${moduleId}`;
    case 'soc':
      // Modules 1-6 have dedicated pages, 7-19 use generic engine
      if (moduleId >= 1 && moduleId <= 6) return `/soc-environment/module-${moduleId}`;
      if (moduleId >= 7 && moduleId <= 19) return `/soc-environment/module/${moduleId}`;
      return `/modules/${moduleId}`;
    case 'cissp':
      return `/msec/modules/${moduleId}`;
    case 'linux':
      return `/linux/modules/${moduleId}`;
    case 'ceh':
    case 'unknown':
    default:
      return `/curriculum`;
  }
};

/**
 * Course color helpers (used optionally by UI components).
 */
export const getCourseColorFromModuleId = (moduleId: number) => {
  const course = getCourseFromModuleId(moduleId);

  switch (course) {
    case 'ccna':
      return { text: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/30' };
    case 'itsm':
      return { text: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/30' };
    case 'soc':
      return { text: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/30' };
    case 'cissp':
      return { text: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' };
    case 'ceh':
      return { text: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30' };
    case 'linux':
      return { text: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' };
    case 'blockchain':
      return { text: 'text-amber-300', bg: 'bg-amber-500/10', border: 'border-amber-500/30' };
    default:
      return { text: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/30' };
  }
};