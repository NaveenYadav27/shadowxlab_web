import React from 'react';
import { vaptCourse } from '@eops/data/vaptCourseData';
import { CourseViewer } from '@eops/components/course/CourseViewer';
import { Target } from 'lucide-react';

export function VAPTCourse() {
  return (
    <CourseViewer
      title="VAPT — Vulnerability Assessment & Penetration Testing"
      subtitle="10-Module Course · Nmap to Enterprise Program Management"
      accentColor="warning"
      icon={<Target className="w-5 h-5 text-warning" />}
      modules={vaptCourse}
      courseType="vapt"
    />
  );
}
