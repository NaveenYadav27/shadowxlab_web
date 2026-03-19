import React from 'react';
import { itsmCourse } from '@eops/data/itsmCourseData';
import { CourseViewer } from '@eops/components/course/CourseViewer';
import { GraduationCap } from 'lucide-react';

export function ITSMCourse() {
  return (
    <CourseViewer
      title="ITSM Course"
      subtitle="ITIL V5 — Incident Management Training · 20 Hours"
      accentColor="info"
      icon={<GraduationCap className="w-5 h-5 text-info" />}
      modules={itsmCourse}
    />
  );
}
