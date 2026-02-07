// ================================================================
// Module Route Utilities
// Determines correct route based on module ID ranges
// SOC: 1-99, CCNA: 100-399, ITSM: 400-499
// ================================================================

export type CourseType = 'soc' | 'ccna' | 'itsm';

/**
 * Get the course type based on module ID
 */
export const getCourseFromModuleId = (moduleId: number): CourseType => {
  if (moduleId >= 400) return 'itsm';
  if (moduleId >= 100) return 'ccna';
  return 'soc';
};

/**
 * Get the correct route path for a module
 */
export const getModuleRoute = (moduleId: number): string => {
  const course = getCourseFromModuleId(moduleId);
  
  switch (course) {
    case 'ccna':
      return `/ccna/modules/${moduleId}`;
    case 'itsm':
      return `/itsm/modules/${moduleId}`;
    case 'soc':
    default:
      return `/modules/${moduleId}`;
  }
};

/**
 * Get course color classes based on module ID
 */
export const getCourseColorFromModuleId = (moduleId: number) => {
  const course = getCourseFromModuleId(moduleId);
  
  switch (course) {
    case 'ccna':
      return {
        text: 'text-cyan-400',
        bg: 'bg-cyan-500/10',
        border: 'border-cyan-500/30'
      };
    case 'itsm':
      return {
        text: 'text-violet-400',
        bg: 'bg-violet-500/10',
        border: 'border-violet-500/30'
      };
    case 'soc':
    default:
      return {
        text: 'text-primary',
        bg: 'bg-primary/10',
        border: 'border-primary/30'
      };
  }
};
