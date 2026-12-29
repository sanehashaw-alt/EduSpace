import { useEffect, useState } from 'react'
import { Navigate, Link, Routes, Route } from 'react-router-dom'
import CourseDetails from './pages/CourseDetails'
import Notes from './pages/Notes'
import Courses from './pages/Courses'
import Quiz from './pages/Quiz'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import './App.css'

function Home() {

  return (

    <section className="hero" id="home">

      <div className="hero-content">

        <p className="tagline">
          YOUR LEARNING JOURNEY STARTS HERE
        </p>

        <h1>
          Learn Today,<br />
          <span>Lead Tomorrow.</span>
        </h1>

        <p className="hero-description">
          Unlock your potential with quality courses,
          comprehensive study notes and interactive quizzes.
          Learn at your own pace and achieve your goals.
        </p>

        <div className="hero-buttons">

          <Link to="/courses" className="primary-btn">
            Explore Courses →
          </Link>

        </div>

      </div>

    </section>

  )

}

function ProtectedRoute({ children }) {

    const [isAuthenticated, setIsAuthenticated] = useState(null)

    useEffect(() => {

        fetch('http://localhost:5000/api/me', {
            credentials: 'include'
        })
        .then(response => {
            setIsAuthenticated(response.ok)
        })
        .catch(() => {
            setIsAuthenticated(false)
        })

    }, [])

    if (isAuthenticated === null) {
        return <h2>Checking login...</h2>
    }

    return isAuthenticated
        ? children
        : <Navigate to="/login" replace />
}

function AuthButtons() {

    const navigate = useNavigate()
    const [isAuthenticated, setIsAuthenticated] = useState(false)

    useEffect(() => {

        fetch('http://localhost:5000/api/me', {
            credentials: 'include'
        })
        .then(response => {
            setIsAuthenticated(response.ok)
        })
        .catch(() => {
            setIsAuthenticated(false)
        })

    }, [])

    const handleLogout = async () => {

        try {

            const response = await fetch('http://localhost:5000/api/logout', {
                method: 'POST',
                credentials: 'include'
            })

            if (response.ok) {
                alert('Logged out successfully!')
                navigate('/login', { replace: true })
            }

        } catch (error) {
            alert('Unable to logout. Please try again.')
        }

    }

    return (

        <AuthButtons />

    )
}


function App() {

  return (

    <div className="website">

      <nav className="navbar">

        <div className="logo">
          Edu<span>Space</span>
        </div>

        <div className="nav-links">

          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/notes">Notes</Link>
          <Link to="/quizzes">Quizzes</Link>

        </div>

        <div className="nav-buttons">

          <Link to="/login" className="login-btn">
            Login
          </Link>

          <Link to="/signup" className="signup-btn">
            Sign Up
          </Link>

        </div>

      </nav>


      <Routes>

        {/* Public Pages */}

        <Route path="/" element={<Home />} />

        <Route path="/courses" element={<Courses />} />

        <Route path="/courses/:id" element={<CourseDetails />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />


        {/* Protected Pages */}
        <Route
          path="/notes"
          element={
            <ProtectedRoute>
              <Notes />
            </ProtectedRoute>
          }
        />

        <Route
          path="/quizzes"
          element={
            <ProtectedRoute>
              <Quiz />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>

    </div>

  )

}

export default App