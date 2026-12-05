
"use client";

import { useState} from "react";

export default function CourseCart() {
  //            variable, function              initialized the variable
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const availableCourses = ["CS5610", "CS5500", "CS5800"];

  const addCourse = (courseName: string) => {
    if (!selectedCourses.includes(courseName)) {
      setSelectedCourses([...selectedCourses, courseName]);
    }
  };

  const deleteCourse = (courseName: string) => {
    setSelectedCourses(selectedCourses.filter((course) => course !== courseName));
  };

  return (
    <div>

      <h3>Click courses to add to cart</h3>

      {availableCourses.map((courseName) => (
        <button key={courseName} onClick={() => addCourse(courseName)}>{courseName}</button>
      ))}

      <h3>Courses in cart</h3>

      <ul>
        {selectedCourses.map((courseName) => (
          <li key={courseName}>
            {courseName} <button onClick={() => deleteCourse(courseName)}>Delete</button>
          </li>
        ))}
      </ul>

      <p>Total courses: {selectedCourses.courseName}</p>

    </div>
  );
}