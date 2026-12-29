import { useParams, Link } from 'react-router-dom'
import './CourseDetails.css'

const courseData = {

  1: {
    name: 'Python Programming',
    level: 'Beginner',
    description: 'Learn Python programming from basics to advanced concepts.',
    duration: '8 Weeks',

    topics: [
      'Introduction to Python',
      'Variables and Data Types',
      'Conditional Statements',
      'Loops',
      'Functions',
      'Lists and Dictionaries',
      'Object Oriented Programming',
      'File Handling'
    ]
  },

  2: {
    name: 'Web Development',
    level: 'Beginner',
    description: 'Learn HTML, CSS and JavaScript to build modern websites.',
    duration: '10 Weeks',

    topics: [
      'Introduction to HTML',
      'HTML Forms and Tables',
      'CSS Fundamentals',
      'CSS Flexbox',
      'CSS Grid',
      'JavaScript Basics',
      'DOM Manipulation',
      'Building a Website'
    ]
  },

  3: {
    name: 'Database Management',
    level: 'Intermediate',
    description: 'Understand SQL, database design and management.',
    duration: '6 Weeks',

    topics: [
      'Introduction to DBMS',
      'Database Models',
      'ER Diagrams',
      'SQL Queries',
      'Normalization',
      'Transactions'
    ]
  }

}

function CourseDetails() {

  const { id } = useParams()

  const course = courseData[id]

  if (!course) {
    return <h2>Course not found!</h2>
  }

  return (

    <div className="course-details">

      <Link to="/courses" className="back-link">
        ← Back to Courses
      </Link>

      <div className="details-header">

        <p>YOUR LEARNING JOURNEY</p>

        <h1>{course.name}</h1>

        <p>{course.description}</p>

        <span>{course.level}</span>

        <span>{course.duration}</span>

      </div>

      <div className="curriculum">

        <h2>Course Curriculum</h2>

        <p>Topics covered in this course:</p>

        {course.topics.map((topic, index) => (

          <div className="topic" key={index}>

            <span>📖 {topic}</span>

            <span>Lesson {index + 1}</span>

          </div>

        ))}

      </div>

      <button className="enroll-btn">
        Enroll Now
      </button>

    </div>

  )

}

export default CourseDetails