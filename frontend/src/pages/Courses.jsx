import { useState } from 'react'
import './Courses.css'
import { Link } from 'react-router-dom'

function Courses() {

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const courses = [
    {
      id: 1,
      name: 'Python Programming',
      category: 'Programming',
      level: 'Beginner',
      description: 'Learn Python programming from basics to advanced concepts.',
      icon: '🐍'
    },

    {
      id: 2,
      name: 'Web Development',
      category: 'Web Development',
      level: 'Beginner',
      description: 'Learn HTML, CSS and JavaScript to build websites.',
      icon: '💻'
    },

    {
      id: 3,
      name: 'Database Management',
      category: 'Database',
      level: 'Intermediate',
      description: 'Understand SQL, database design and management.',
      icon: '🗄️'
    },

    {
      id: 4,
      name: 'Machine Learning',
      category: 'Programming',
      level: 'Advanced',
      description: 'Explore machine learning algorithms and applications.',
      icon: '🤖'
    },

    {
      id: 5,
      name: 'Java Programming',
      category: 'Programming',
      level: 'Beginner',
      description: 'Learn object-oriented programming using Java.',
      icon: '☕'
    },

    {
      id: 6,
      name: 'Data Structures',
      category: 'Programming',
      level: 'Intermediate',
      description: 'Understand arrays, linked lists, stacks and queues.',
      icon: '📊'
    }
  ]

  const filteredCourses = courses.filter(course => {

    const matchesSearch = course.name
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || course.category === category

    return matchesSearch && matchesCategory

  })

  return (

    <div className="courses-page">

      <div className="courses-header">

        <p>EXPAND YOUR KNOWLEDGE</p>

        <h1>Explore Our Courses</h1>

        <span>
          Discover courses and develop skills for your future.
        </span>

      </div>


      {/* Search Bar */}

      <div className="search-container">

        <input
          type="text"
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>


      {/* Category Filter */}

      <div className="filter-container">

        {['All', 'Programming', 'Web Development', 'Database'].map(item => (

          <button
            key={item}
            className={category === item ? 'active-filter' : ''}
            onClick={() => setCategory(item)}
          >
            {item}

          </button>

        ))}

      </div>


      {/* Course Cards */}

      <div className="courses-grid">

        {filteredCourses.length > 0 ? (

          filteredCourses.map(course => (

            <div className="course-card" key={course.id}>

              <div className="course-icon">
                {course.icon}
              </div>

              <span className="course-level">
                {course.level}
              </span>

              <h3>{course.name}</h3>

              <p>{course.description}</p>

              <Link
                to={`/courses/${course.id}`}
                className="view-course-btn"
              >
                View Course →
              </Link>

            </div>

          ))

        ) : (

          <h3 className="no-courses">
            No courses found!
          </h3>

        )}

      </div>

    </div>

  )

}

export default Courses