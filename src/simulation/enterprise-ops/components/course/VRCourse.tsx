import React from 'react';
import { vrCourse } from '@eops/data/vrCourseData';
import { CourseViewer } from '@eops/components/course/CourseViewer';
import { ShieldAlert } from 'lucide-react';

export function VRCourse() {
  return (
    <CourseViewer
      title="Vulnerability Response Course"
      subtitle="ServiceNow VR Training Curriculum"
      accentColor="warning"
      icon={<ShieldAlert className="w-5 h-5 text-warning" />}
      modules={vrCourse}
    />
  );
}
