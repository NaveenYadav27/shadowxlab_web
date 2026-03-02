import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { modules, stageInfo, Stage, getModulesByStage } from "@/data/modules";
import { SortFilterBar, type FilterState } from "@/components/filters/SortFilterBar";
import { getRequiredTierForModule } from "@/config/roleTierMapping";
import {
  ccnaModules,
  ccnaStageInfo,
  type CCNAStage,
  getCCNAModulesByStage,
  type CCNAModule,
} from "@/data/ccnaModules";
import {
  itsmModules,
  itsmStageInfo,
  type ITSMStage,
  getITSMModulesByStage,
  type ITSMModule,
} from "@/data/itsmModules";
import {
  linuxModules,
  linuxStageInfo,
  type LinuxStage,
  getLinuxModulesByStage,
  type LinuxModule,
} from "@/data/linuxModules";
import {
  msecModules,
  msecStageInfo,
  type MSECStage,
  getMSECModulesByStage,
  type MSECModule,
} from "@/data/msecModules";
import { ModuleCard } from "@/components/cards/ModuleCard";
import { StageIndicator } from "@/components/ui/StageIndicator";
import { getActiveCourses, getCourseColorClasses, type CourseCode } from "@/data/courses";
import { useCourseEnrollment } from "@/hooks/useCourseEnrollment";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useAuth } from "@/hooks/useAuth";
import { useAnalystRole } from "@/hooks/useAnalystRole";
import { getAllRoleTiers, canTierAccessModule } from "@/config/roleTierMapping";
import {
  Clock,
  FlaskConical,
  GraduationCap,
  Target,
  Shield,
  Network,
  Headset,
  Lock,
  CheckCircle2,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const courseIcons: Record<CourseCode, React.ReactNode> = {
  soc: <Shield className="w-5 h-5" />,
  ccna: <Network className="w-5 h-5" />,
  itsm: <Headset className="w-5 h-5" />,
  cissp: <ShieldCheck className="w-5 h-5" />,
  ceh: <Shield className="w-5 h-5" />,
  linux: <Target className="w-5 h-5" />,
  cyberops: <Shield className="w-5 h-5" />,
};

const Curriculum = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const courseParam = searchParams.get("course");

  const { user, isAdmin } = useAuth();
  const { enrollments, isEnrolledIn, loading: enrollmentLoading } = useCourseEnrollment();
  const { profile } = useUserProfile();
  const { tier: analystTier } = useAnalystRole();

  const activeCourses = getActiveCourses();
  const enrolledCourseCodes = useMemo(
    () => new Set(enrollments.filter((e) => e.isActive).map((e) => e.courseCode)),
    [enrollments]
  );

  const visibleCourses = useMemo(() => {
    if (!user || isAdmin) return activeCourses;
    return activeCourses.filter((course) => enrolledCourseCodes.has(course.code));
  }, [activeCourses, user, isAdmin, enrolledCourseCodes]);

  const allowedCourseCodes = useMemo(
    () => visibleCourses.map((course) => course.code),
    [visibleCourses]
  );

  const getInitialCourse = (): CourseCode => {
    if (courseParam && allowedCourseCodes.includes(courseParam as CourseCode)) {
      return courseParam as CourseCode;
    }
    if (profile?.defaultCourse && allowedCourseCodes.includes(profile.defaultCourse as CourseCode)) {
      return profile.defaultCourse as CourseCode;
    }
    const last = localStorage.getItem("sx_last_course");
    if (last && allowedCourseCodes.includes(last as CourseCode)) {
      return last as CourseCode;
    }
    return (allowedCourseCodes[0] ?? "soc") as CourseCode;
  };

  const [selectedCourse, setSelectedCourse] = useState<CourseCode>(getInitialCourse);
  const roleTiers = getAllRoleTiers();

  // Sort & Filter state for SOC
  const [filters, setFilters] = useState<FilterState>({
    roleTier: 'all',
    sort: 'default',
    severity: 'all',
    mitreTactic: 'all',
  });

  // Filtered & sorted SOC modules
  const filteredSOCTiers = useMemo(() => {
    let tiers = roleTiers;
    if (filters.roleTier !== 'all') {
      tiers = tiers.filter(t => t.tier === filters.roleTier);
    }
    return tiers.map(tierConfig => {
      let tierModules = modules.filter(
        m => m.id >= tierConfig.moduleRange[0] && m.id <= tierConfig.moduleRange[1]
      );
      if (filters.sort === 'difficulty-asc') {
        const order = ['foundation', 'controlled', 'operational', 'readiness'];
        tierModules = [...tierModules].sort((a, b) => order.indexOf(a.stage) - order.indexOf(b.stage));
      } else if (filters.sort === 'difficulty-desc') {
        const order = ['foundation', 'controlled', 'operational', 'readiness'];
        tierModules = [...tierModules].sort((a, b) => order.indexOf(b.stage) - order.indexOf(a.stage));
      }
      return { tierConfig, tierModules };
    });
  }, [filters, roleTiers]);

  // Persist last selection for non-deep-linked entrypoints
  useEffect(() => {
    localStorage.setItem("sx_last_course", selectedCourse);
  }, [selectedCourse]);


  // SOC stages
  const socStages: Stage[] = ['foundation', 'controlled', 'operational', 'readiness'];
  
  // CCNA stages
  const ccnaStages: CCNAStage[] = ['fundamentals', 'routing_switching', 'enterprise', 'operations'];
  
  // ITSM stages
  const itsmStages: ITSMStage[] = ['foundations', 'operations', 'service_transition', 'continual_improvement'];
  
  // MSEC stages
  const msecStages: MSECStage[] = ['identity_fundamentals', 'threat_protection', 'security_operations', 'information_protection', 'governance_compliance'];
  
  // Linux stages
  const linuxStages: LinuxStage[] = ['fundamentals', 'system_security', 'network_defense', 'incident_response'];

  // Calculate totals based on selected course
  const getCourseTotals = (courseCode: CourseCode) => {
    switch (courseCode) {
      case 'soc':
        return {
          modules: modules.length,
          hours: modules.reduce((acc, m) => acc + parseInt(m.duration), 0),
          labs: modules.reduce((acc, m) => acc + m.labs, 0),
          stages: 4
        };
      case 'ccna':
        return {
          modules: ccnaModules.length,
          hours: ccnaModules.reduce((acc, m) => acc + parseInt(m.duration), 0),
          labs: ccnaModules.reduce((acc, m) => acc + m.labs, 0),
          stages: 4
        };
      case 'itsm':
        return {
          modules: itsmModules.length,
          hours: itsmModules.reduce((acc, m) => acc + parseInt(m.duration), 0),
          labs: itsmModules.reduce((acc, m) => acc + m.labs, 0),
          stages: 4
        };
      case 'cissp':
        return {
          modules: msecModules.length,
          hours: msecModules.reduce((acc, m) => acc + parseInt(m.duration), 0),
          labs: msecModules.reduce((acc, m) => acc + m.labs, 0),
          stages: 5
        };
      case 'linux':
        return {
          modules: linuxModules.length,
          hours: linuxModules.reduce((acc, m) => acc + parseInt(m.duration), 0),
          labs: linuxModules.reduce((acc, m) => acc + m.labs, 0),
          stages: 4
        };
      default:
        return { modules: 0, hours: 0, labs: 0, stages: 0 };
    }
  };

  const courseTotals = getCourseTotals(selectedCourse);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="relative py-8 sm:py-16 overflow-hidden">
          <CyberGrid className="absolute inset-0" />
          <GlowOrb className="top-0 right-1/4" size="lg" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">
                Complete <span className="text-primary">Training Curriculum</span>
              </h1>
              <p className="text-sm sm:text-lg text-muted-foreground mb-6 sm:mb-8 px-2">
                Enterprise-grade training programs with hands-on labs and real-world scenarios.
              </p>

              {/* Course Selector - Mobile Optimized */}
              {user && !isAdmin && !enrollmentLoading && visibleCourses.length === 0 ? (
                <div className="mb-8 p-4 rounded-lg border border-border bg-card/40">
                  <p className="text-sm text-muted-foreground">
                    No courses are assigned yet. Please contact admin to enroll you in a course.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-2 sm:gap-3 mb-8">
                    {visibleCourses.map((course) => {
                      const colors = getCourseColorClasses(course.code);
                      const isSelected = selectedCourse === course.code;
                      const enrolled = isAdmin || isEnrolledIn(course.code);
                      return (
                        <button
                          key={course.code}
                          onClick={() => {
                            setSelectedCourse(course.code);
                            setSearchParams({ course: course.code });
                          }}
                          className={cn(
                            "flex flex-col sm:flex-row items-center gap-1 sm:gap-2 px-3 py-2.5 sm:px-4 sm:py-2 rounded-lg border transition-all relative text-center sm:text-left",
                            isSelected
                              ? `${colors.bg} ${colors.text} ${colors.border} ring-2 ring-offset-2 ring-offset-background`
                              : "bg-card/50 border-border/50 text-muted-foreground hover:border-border hover:text-foreground"
                          )}
                        >
                          <div className="flex items-center gap-1.5">
                            {courseIcons[course.code]}
                            <span className="font-medium text-sm sm:text-base">{course.shortName}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="text-[10px] sm:text-xs opacity-70">({course.moduleCount})</span>
                            {user && (
                              enrolled ? (
                                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-success" />
                              ) : (
                                <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground/50" />
                              )
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Course Description - Mobile Optimized */}
                  <div className="mb-6 sm:mb-8">
                    {visibleCourses.map((course) => {
                      if (course.code !== selectedCourse) return null;
                      const colors = getCourseColorClasses(course.code);
                      const enrolled = isAdmin || isEnrolledIn(course.code);
                      return (
                        <div key={course.code} className={cn("p-3 sm:p-4 rounded-lg", colors.bg, colors.border, "border")}>
                          <h2 className={cn("font-display text-lg sm:text-xl font-semibold mb-2", colors.text)}>
                            {course.name}
                          </h2>
                          <p className="text-muted-foreground text-xs sm:text-sm">{course.description}</p>
                          {course.certificationAlignment.length > 0 && (
                            <div className="mt-3 flex flex-wrap justify-center gap-1.5 sm:gap-2">
                              {course.certificationAlignment.map((cert) => (
                                <span key={cert} className="text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded bg-background/50 text-foreground/80">
                                  {cert}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Enrollment Status */}
                          {user && (
                            <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-border/30">
                              {enrolled ? (
                                <div className="flex items-center justify-center gap-2 text-success text-xs sm:text-sm">
                                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                  <span>{isAdmin ? "Admin access" : "Enrolled"}</span>
                                </div>
                              ) : (
                                <div className="flex flex-col items-center gap-1.5 sm:gap-2">
                                  <div className="flex items-center gap-2 text-muted-foreground text-xs sm:text-sm">
                                    <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    <span>Enrollment required</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}

                          {!user && (
                            <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-border/30">
                              <div className="flex flex-col items-center gap-2">
                                <div className="flex items-center gap-2 text-muted-foreground text-xs sm:text-sm">
                                  <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                  <span>Sign in to access</span>
                                </div>
                                <Link to="/login">
                                  <Button size="sm" variant="outline" className={cn(colors.border, colors.text, "text-xs h-8")}>
                                    Sign In
                                  </Button>
                                </Link>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Stats - Mobile Optimized */}
                  <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-2xl mx-auto">
                    <StatCard icon={GraduationCap} value={String(courseTotals.modules)} label="Modules" />
                    <StatCard icon={Clock} value={`${courseTotals.hours}+`} label="Hours" />
                    <StatCard icon={FlaskConical} value={String(courseTotals.labs)} label="Labs" />
                    <StatCard icon={Target} value={String(courseTotals.stages)} label="Stages" />
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* SOC Course Content — Grouped by Role Tier */}
        {selectedCourse === 'soc' && (
          <>
            {/* Sort & Filter Bar */}
            <div className="container mx-auto px-4 mb-4">
              <SortFilterBar
                filters={filters}
                onChange={setFilters}
                showRoleTier
                showSeverity={false}
                showMitre={false}
                showDifficulty
                showProgress
              />
            </div>

            {filteredSOCTiers.map(({ tierConfig, tierModules }, tierIndex) => {
              if (tierModules.length === 0) return null;
              const userCanAccess = isAdmin || canTierAccessModule(analystTier, tierConfig.moduleRange[0]);

              return (
                <section key={tierConfig.tier} className="py-16 relative">
                  <div className="container mx-auto px-4">
                    {/* Tier Header */}
                    <div className={cn("flex items-center gap-4 mb-8 px-4 py-3 rounded-lg border", tierConfig.bgColor, tierConfig.borderColor)}>
                      <span className="text-2xl">{tierConfig.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className={cn("font-display font-semibold", tierConfig.color)}>{tierConfig.label}</h3>
                          {user && !isAdmin && (
                            userCanAccess ? (
                              <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-success/10 text-success border border-success/30">
                                <ShieldCheck className="w-3 h-3" /> Unlocked
                              </span>
                            ) : (
                              <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-muted/50 text-muted-foreground border border-border/50">
                                <Lock className="w-3 h-3" /> Requires Tier Promotion
                              </span>
                            )
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{tierConfig.description}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          Modules {tierConfig.moduleRange[0]}–{tierConfig.moduleRange[1]}
                        </p>
                      </div>
                    </div>

                    {/* Module Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {tierModules.map((module, index) => {
                        const moduleLocked = user && !isAdmin && !canTierAccessModule(analystTier, module.id);
                        return (
                          <div 
                            key={module.id}
                            className="animate-fade-in-up"
                            style={{ animationDelay: `${index * 100}ms` }}
                          >
                            <ModuleCard module={module} tierLocked={!!moduleLocked} />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Tier Separator */}
                  {tierIndex < filteredSOCTiers.length - 1 && (
                    <div className="container mx-auto px-4 mt-16">
                      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
                    </div>
                  )}
                </section>
              );
            })}
          </>
        )}

        {/* CCNA Course Content */}
        {selectedCourse === 'ccna' && (
          <>
            {ccnaStages.map((stage, stageIndex) => {
              const stageModules = getCCNAModulesByStage(stage);
              const info = ccnaStageInfo[stage];

              return (
                <section key={stage} className="py-16 relative">
                  <div className="container mx-auto px-4">
                    {/* Stage Header */}
                    <div className="flex items-center gap-4 mb-8">
                      <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
                        <span className="text-xl">{info.icon}</span>
                        <div>
                          <h3 className="font-display font-semibold text-cyan-400">{info.name}</h3>
                          <p className="text-xs text-muted-foreground">{info.description}</p>
                        </div>
                      </div>
                    </div>

                    {/* Module Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {stageModules.map((module, index) => (
                        <div 
                          key={module.id}
                          className="animate-fade-in-up"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <CCNAModuleCard module={module} />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stage Separator */}
                  {stageIndex < ccnaStages.length - 1 && (
                    <div className="container mx-auto px-4 mt-16">
                      <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
                    </div>
                  )}
                </section>
              );
            })}
          </>
        )}

        {/* ITSM Course Content */}
        {selectedCourse === 'itsm' && (
          <>
            {itsmStages.map((stage, stageIndex) => {
              const stageModules = getITSMModulesByStage(stage);
              const info = itsmStageInfo[stage];

              return (
                <section key={stage} className="py-16 relative">
                  <div className="container mx-auto px-4">
                    {/* Stage Header */}
                    <div className="flex items-center gap-4 mb-8">
                      <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-violet-500/10 border border-violet-500/30">
                        <span className="text-xl">{info.icon}</span>
                        <div>
                          <h3 className="font-display font-semibold text-violet-400">{info.name}</h3>
                          <p className="text-xs text-muted-foreground">{info.description}</p>
                        </div>
                      </div>
                    </div>

                    {/* Module Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {stageModules.map((module, index) => (
                        <div 
                          key={module.id}
                          className="animate-fade-in-up"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <ITSMModuleCard module={module} />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stage Separator */}
                  {stageIndex < itsmStages.length - 1 && (
                    <div className="container mx-auto px-4 mt-16">
                      <div className="h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
                    </div>
                  )}
                </section>
              );
            })}
          </>
        )}
        {/* MS Security Course Content */}
        {selectedCourse === 'cissp' && (
          <>
            {msecStages.map((stage, stageIndex) => {
              const stageModules = getMSECModulesByStage(stage);
              const info = msecStageInfo[stage];

              return (
                <section key={stage} className="py-16 relative">
                  <div className="container mx-auto px-4">
                    {/* Stage Header */}
                    <div className="flex items-center gap-4 mb-8">
                      <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-amber-500/10 border border-amber-500/30">
                        <span className="text-xl">{info.icon}</span>
                        <div>
                          <h3 className="font-display font-semibold text-amber-400">{info.name}</h3>
                          <p className="text-xs text-muted-foreground">{info.description}</p>
                        </div>
                      </div>
                    </div>

                    {/* Module Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {stageModules.map((module, index) => (
                        <div 
                          key={module.id}
                          className="animate-fade-in-up"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <MSECModuleCard module={module} />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stage Separator */}
                  {stageIndex < msecStages.length - 1 && (
                    <div className="container mx-auto px-4 mt-16">
                      <div className="h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
                    </div>
                  )}
                </section>
              );
            })}
          </>
        )}

        {/* Linux Security Course Content */}
        {selectedCourse === 'linux' && (
          <>
            {linuxStages.map((stage, stageIndex) => {
              const stageModules = getLinuxModulesByStage(stage);
              const info = linuxStageInfo[stage];

              return (
                <section key={stage} className="py-16 relative">
                  <div className="container mx-auto px-4">
                    {/* Stage Header */}
                    <div className="flex items-center gap-4 mb-8">
                      <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                        <span className="text-xl">{info.icon}</span>
                        <div>
                          <h3 className="font-display font-semibold text-emerald-400">{info.name}</h3>
                          <p className="text-xs text-muted-foreground">{info.description}</p>
                        </div>
                      </div>
                    </div>

                    {/* Module Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {stageModules.map((module, index) => (
                        <div 
                          key={module.id}
                          className="animate-fade-in-up"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <LinuxModuleCard module={module} />
                        </div>
                      ))}
                    </div>
                  </div>

                  {stageIndex < linuxStages.length - 1 && (
                    <div className="container mx-auto px-4 mt-16">
                      <div className="h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
                    </div>
                  )}
                </section>
              );
            })}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

const StatCard = ({ icon: Icon, value, label }: { icon: any; value: string; label: string }) => (
  <div className="p-2 sm:p-4 rounded-lg bg-card/50 border border-border/50">
    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary mb-1 sm:mb-2 mx-auto" />
    <div className="font-display text-lg sm:text-2xl font-bold text-foreground">{value}</div>
    <div className="text-[10px] sm:text-xs text-muted-foreground">{label}</div>
  </div>
);


const CCNAModuleCard = ({ module }: { module: CCNAModule }) => (
  <Link
    to={`/ccna/modules/${module.id}`}
    className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-lg"
  >
    <div className="p-4 sm:p-6 rounded-lg bg-card/50 border border-cyan-500/30 hover:border-cyan-500/50 transition-all group">
      <div className="flex items-center justify-between mb-2 sm:mb-3">
        <span className="text-[10px] sm:text-xs font-mono text-cyan-400">Module {module.id}</span>
        <span className="text-[10px] sm:text-xs text-muted-foreground">{module.duration}</span>
      </div>
      <h4 className="font-display font-semibold text-sm sm:text-base text-foreground mb-1 group-hover:text-cyan-400 transition-colors">
        {module.title}
      </h4>
      <p className="text-[10px] sm:text-xs text-cyan-400/80 mb-2 sm:mb-3">{module.subtitle}</p>
      <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 mb-3 sm:mb-4">{module.description}</p>
      <div className="flex items-center justify-between text-[10px] sm:text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <FlaskConical className="w-3 h-3" />
          {module.labs} Labs
        </span>
        <span className="text-cyan-400/60">{module.topics.length} Topics</span>
      </div>
    </div>
  </Link>
);

const ITSMModuleCard = ({ module }: { module: ITSMModule }) => (
  <Link
    to={`/itsm/modules/${module.id}`}
    className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-lg"
  >
    <div className="p-4 sm:p-6 rounded-lg bg-card/50 border border-violet-500/30 hover:border-violet-500/50 transition-all group">
      <div className="flex items-center justify-between mb-2 sm:mb-3">
        <span className="text-[10px] sm:text-xs font-mono text-violet-400">Module {module.id}</span>
        <span className="text-[10px] sm:text-xs text-muted-foreground">{module.duration}</span>
      </div>
      <h4 className="font-display font-semibold text-sm sm:text-base text-foreground mb-1 group-hover:text-violet-400 transition-colors">
        {module.title}
      </h4>
      <p className="text-[10px] sm:text-xs text-violet-400/80 mb-2 sm:mb-3">{module.subtitle}</p>
      <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 mb-3 sm:mb-4">{module.description}</p>
      <div className="flex items-center justify-between text-[10px] sm:text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <FlaskConical className="w-3 h-3" />
          {module.labs} Labs
        </span>
        <span className="text-violet-400/60">{module.topics.length} Topics</span>
      </div>
    </div>
  </Link>
);

const MSECModuleCard = ({ module }: { module: MSECModule }) => (
  <Link
    to={`/msec/modules/${module.id}`}
    className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-lg"
  >
    <div className="p-4 sm:p-6 rounded-lg bg-card/50 border border-amber-500/30 hover:border-amber-500/50 transition-all group">
      <div className="flex items-center justify-between mb-2 sm:mb-3">
        <span className="text-[10px] sm:text-xs font-mono text-amber-400">Module {module.id}</span>
        <span className="text-[10px] sm:text-xs text-muted-foreground">{module.duration}</span>
      </div>
      <h4 className="font-display font-semibold text-sm sm:text-base text-foreground mb-1 group-hover:text-amber-400 transition-colors">
        {module.title}
      </h4>
      <p className="text-[10px] sm:text-xs text-amber-400/80 mb-2 sm:mb-3">{module.subtitle}</p>
      <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 mb-3 sm:mb-4">{module.description}</p>
      <div className="flex items-center justify-between text-[10px] sm:text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <FlaskConical className="w-3 h-3" />
          {module.labs} Labs
        </span>
        <span className="text-amber-400/60">{module.topics.length} Topics</span>
      </div>
      {/* Certification badges */}
      <div className="mt-2 sm:mt-3 flex flex-wrap gap-1">
        {module.certificationAlignment.slice(0, 3).map((cert) => (
          <span key={cert} className="text-[9px] sm:text-[10px] px-1 sm:px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400/70">
            {cert}
          </span>
        ))}
      </div>
    </div>
  </Link>
);

const LinuxModuleCard = ({ module }: { module: LinuxModule }) => (
  <Link
    to={`/linux/modules/${module.id}`}
    className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-lg"
  >
    <div className="p-4 sm:p-6 rounded-lg bg-card/50 border border-emerald-500/30 hover:border-emerald-500/50 transition-all group">
      <div className="flex items-center justify-between mb-2 sm:mb-3">
        <span className="text-[10px] sm:text-xs font-mono text-emerald-400">Module {module.id}</span>
        <span className="text-[10px] sm:text-xs text-muted-foreground">{module.duration}</span>
      </div>
      <h4 className="font-display font-semibold text-sm sm:text-base text-foreground mb-1 group-hover:text-emerald-400 transition-colors">
        {module.title}
      </h4>
      <p className="text-[10px] sm:text-xs text-emerald-400/80 mb-2 sm:mb-3">{module.subtitle}</p>
      <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 mb-3 sm:mb-4">{module.description}</p>
      <div className="flex items-center justify-between text-[10px] sm:text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <FlaskConical className="w-3 h-3" />
          {module.labs} Labs
        </span>
        <span className="text-emerald-400/60">{module.topics.length} Topics</span>
      </div>
    </div>
  </Link>
);

export default Curriculum;