import React from 'react';
import { blockchainCourse } from '@eops/data/blockchainCourseData';
import { CourseViewer } from '@eops/components/course/CourseViewer';
import { Link } from 'lucide-react';

export function BlockchainCourse() {
  return (
    <CourseViewer
      title="Blockchain Security"
      subtitle="Blockchain + Cybersecurity Hybrid Training"
      accentColor="warning"
      icon={<Link className="w-5 h-5 text-warning" />}
      modules={blockchainCourse}
      courseType="blockchain"
    />
  );
}
