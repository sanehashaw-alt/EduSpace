import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Auth.css'

function Login() {

    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const handleLogin = async (e) => {
        e.preventDefault()

        setMessage('')
        setLoading(true)

        try {
            const response = await fetch('http://localhost:5000/api/login', {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email,
                    password
                })
            })

            const data = await response.json()

            if (response.ok) {
                alert('Login successful! Welcome to EduSpace.')
                navigate('/dashboard',{replace:true})
            } else {
                setMessage(data.message || 'Invalid email or password.')
            }

        } catch (error) {
            setMessage('Unable to connect to server. Please try again.')
        }

        setLoading(false)
    }

    return (
        <div className="auth-container">

            <div className="auth-card">

                <h1>Welcome Back!</h1>

                <p>Continue your learning journey with EduSpace.</p>
                
                <form onSubmit={handleLogin}>

                    <label>Email Address </label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    
                    <label>Password </label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    
                    {message && <p className="auth-message">{message}</p>}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>

                </form>
                
                <p className="auth-link">
                    Don't have an account?
                    <Link to="/signup"> Sign Up</Link>
                </p>

            </div>

        </div>
    )
}

export default Login