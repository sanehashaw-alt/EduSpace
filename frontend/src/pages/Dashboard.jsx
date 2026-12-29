import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Dashboard.css'

function Dashboard() {

    const navigate = useNavigate()

    const [student, setStudent] = useState(null)
    const [loading, setLoading] = useState(true)
    const [message, setMessage] = useState('')

    // Check whether the student is logged in
    useEffect(() => {

        const checkLogin = async () => {

            try {

                const response = await fetch('http://localhost:5000/api/me', {
                    credentials: 'include'
                })

                if (!response.ok) {
                    navigate('/login', { replace: true })
                    return
                }

                const data = await response.json()
                setStudent(data.student)

            } catch (error) {
                setMessage('Unable to connect to server. Please try again.')
            }

            setLoading(false)
        }

        checkLogin()

    }, [navigate])


    // Logout function
    const handleLogout = async () => {

        try {

            const response = await fetch('http://localhost:5000/api/logout', {
                method: 'POST',
                credentials: 'include'
            })

            if (response.ok) {
                navigate('/login', { replace: true })
            } else {
                setMessage('Unable to logout. Please try again.')
            }

        } catch (error) {
            setMessage('Unable to connect to server.')
        }
    }


    if (loading) {
        return <h2>Loading Dashboard...</h2>
    }

    if (!student) {
        return <p>{message || 'Loading student information...'}</p>
    }


    return (

        <div className="dashboard-container">

            <section className="dashboard-welcome">

                <h1>Welcome, {student.name}!</h1>

                <p>
                    Welcome to your EduSpace learning dashboard.
                    Continue your learning journey.
                </p>

                <button
                    className="dashboard-logout"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </section>


            {message && <p>{message}</p>}


            <section className="dashboard-cards">

                <div className="dashboard-card">
                    <h2>My Courses</h2>

                    <p>
                        Explore courses and improve your knowledge.
                    </p>

                    <Link to="/courses">
                        Explore Courses
                    </Link>
                </div>


                <div className="dashboard-card">
                    <h2>My Notes</h2>

                    <p>
                        Access your study notes and learning materials.
                    </p>

                    <Link to="/notes">
                        View Notes
                    </Link>
                </div>


                <div className="dashboard-card">
                    <h2>My Quizzes</h2>

                    <p>
                        Test your knowledge with interactive quizzes.
                    </p>

                    <Link to="/quizzes">
                        Start Quiz
                    </Link>
                </div>

            </section>


            <section className="dashboard-progress">

                <h2>Learning Progress</h2>

                <p>Your learning progress will appear here.</p>

                <div className="progress-bar">
                    <div className="progress-fill"></div>
                </div>

                <p>0% Completed</p>

            </section>

        </div>

    )
}

export default Dashboard