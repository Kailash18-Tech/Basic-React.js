import React from 'react'
const course=["java","C++","python"]
function Courses() {
  return (
    <div>
      <h2>Courses Offered</h2>
      <ul>
        {course.map((c, index) => (
          <li key={index}>{c}</li>
        ))}
      </ul>
    </div>
  )
}

export default Courses
