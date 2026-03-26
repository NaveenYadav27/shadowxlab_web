import React from 'react';
import { CourseViewer } from '@eops/components/course/CourseViewer';
import { socOpsCourseModules } from '@eops/data/socCourseData';
import { Radar } from 'lucide-react';

export function SOCOpsCourse() {
  return (
    <CourseViewer
      title="Enterprise SOC Operations"
      subtitle="10-Module Interactive Course · Alert Triage to SOC Governance"
      accentColor="text-destructive"
      icon={<Radar className="w-6 h-6 text-destructive" />}
      modules={socOpsCourseModules}
      courseType="soc"
    />
  );
}
