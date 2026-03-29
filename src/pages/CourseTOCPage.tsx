import React from 'react';
import { CourseTOC } from '@/components/course/CourseTOC';

export default function CourseTOCPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <CourseTOC />
      </div>
    </div>
  );
}
