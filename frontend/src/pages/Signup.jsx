import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Auth.css'

function Signup() {

  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSignup = async (e) => {

    e.preventDefault()

    setMessage('')

    if (password !== confirmPassword) {
      setMessage('Passwords do not match!')
      return
    }

    if (password.length < 8) {
      setMessage('Password must contain at least 8 characters!')
      return
    }

    setLoading(true)

    try {

      const response = await fetch('http://127.0.0.1:5000/api/register', {

        method: 'POST',

        headers: {
          'Content-Type': 'application/json'
        },

        body: JSON.stringify({
          name,
          email,
          password
        })

      })

      const data = await response.json()

      if (response.ok) {

        alert('Registration successful! Please login.')

        navigate('/login')

      } else {

        setMessage(data.message || 'Registration failed!')

      }

    } catch (error) {

      setMessage('Unable to connect to server. Please try again.')

    } finally {

      setLoading(false)

    }

  }

  return (

    <div className="auth-page">

      <div className="auth-card">

        <div className="auth-heading">

          <h1>Create Account</h1>

          <p>Join EduSpace and start your learning journey.</p>
        <br></br>
        </div>

        <form onSubmit={handleSignup}>

          <div className="form-group">

            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

          </div>

          <div className="form-group">

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>

          <div className="form-group">

            <label>Password</label>

            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength="8"
              required
            />

          </div>

          <div className="form-group">

            <label>Confirm Password</label>

            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

          </div>

          {message && (

            <p className="auth-message">
              {message}
            </p>

          )}

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >

            {loading ? 'Creating Account...' : 'Create Account'}

          </button>

        </form>

        <p className="auth-switch">

          Already have an account?

          <Link to="/login"> Login</Link>

        </p>

      </div>

    </div>

  )

}

export default Signup