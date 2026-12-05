import React from 'react';

function CourseProgress({ courses }) {
  
  const colorVariants = {
    blue: 'bg-blue-500',
    purple: 'bg-purple-500',
    pink: 'bg-pink-500',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Course Progress</h2>
      <div className="space-y-4">
        {courses.map((course) => (
          <div key={course.id} className="bg-gray-50 rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-medium text-gray-800">{course.name}</h3>
              <span className="text-sm text-gray-500">{course.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  colorVariants[course.color] || 'bg-blue-500'
                }`}
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>
            <div className="mt-2 flex justify-between text-sm">
              <span className="text-gray-500">Next: {course.nextLesson}</span>
              <span className="text-gray-500">{course.instructor}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CourseProgress;