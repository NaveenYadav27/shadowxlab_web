import React from 'react';
import { grcCourse } from '@eops/data/grcCourseData';
import { CourseViewer } from '@eops/components/course/CourseViewer';
import { Shield } from 'lucide-react';

export function GRCCourse() {
  return (
    <CourseViewer
      title="GRC Course"
      subtitle="Enterprise GRC Professional Training"
      accentColor="success"
      icon={<Shield className="w-5 h-5 text-success" />}
      modules={grcCourse}
    />
  );
}
