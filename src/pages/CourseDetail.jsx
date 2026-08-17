import React from 'react'
import { useParams } from 'react-router-dom'

const CourseDetail = () => {
  const { id } = useParams()
  console.log('Course ID:', id) // Log the course ID to the console

  return (
    <div>
      <h1>Course Detail</h1>
      <p className="text-lg py-1 text-center">Course ID: {id}</p>
    </div>
  )
}

export default CourseDetail
