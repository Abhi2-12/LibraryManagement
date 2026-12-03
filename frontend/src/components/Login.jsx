import { useState } from 'react'

function Login({ onLogin }) {
    const [isRegister, setIsRegister] = useState(false)

    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()

        setError('')
        setSuccess('')
        setLoading(true)

        try {
            // REGISTRATION
            if (isRegister) {
                const response = await fetch(
                    'http://localhost:8080/api/auth/register',
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            fullName,
                            email,
                            username,
                            password
                        })
                    }
                )

                const data = await response.json()

                if (!response.ok) {
                    throw new Error(
                        data.message || 'Registration failed'
                    )
                }

                setSuccess('Registration successful! Please log in.')

                setIsRegister(false)
                setUsername(username)
                setPassword('')
                setFullName('')
                setEmail('')

            } 
            // LOGIN
            else {
                const authHeader =
                    'Basic ' + btoa(username + ':' + password)

                const response = await fetch(
                    'http://localhost:8080/api/auth/me',
                    {
                        method: 'GET',
                        headers: {
                            Authorization: authHeader
                        }
                    }
                )

                if (!response.ok) {
                    throw new Error('Invalid username or password')
                }

                const userData = await response.json()

                onLogin({
                    ...userData,
                    authHeader
                })
            }

        } catch (err) {
            setError(err.message || 'Unable to connect to the server')
        } finally {
            setLoading(false)
        }
    }

    function switchMode() {
        setIsRegister(!isRegister)
        setError('')
        setSuccess('')
        setPassword('')
    }

    return (
        <div className="login-container">
            <div className="login-card">

                <h1>Library Management</h1>

                <p>
                    {isRegister
                        ? 'Create your library account'
                        : 'Please login to continue'}
                </p>

                <form onSubmit={handleSubmit}>

                    {isRegister && (
                        <>
                            <div>
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter full name"
                                    value={fullName}
                                    onChange={(event) =>
                                        setFullName(event.target.value)
                                    }
                                    required
                                />
                            </div>

                            <div>
                                <label>Email</label>
                                <input
                                    type="email"
                                    placeholder="Enter email address"
                                    value={email}
                                    onChange={(event) =>
                                        setEmail(event.target.value)
                                    }
                                    required
                                />
                            </div>
                        </>
                    )}

                    <div>
                        <label>Username</label>
                        <input
                            type="text"
                            placeholder="Enter username"
                            value={username}
                            onChange={(event) =>
                                setUsername(event.target.value)
                            }
                            required
                        />
                    </div>

                    <div>
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(event) =>
                                setPassword(event.target.value)
                            }
                            required
                        />
                    </div>

                    {error && (
                        <p className="login-error">{error}</p>
                    )}

                    {success && (
                        <p className="login-success">{success}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading
                            ? 'Please wait...'
                            : isRegister
                                ? 'Create Account'
                                : 'Login'}
                    </button>

                </form>

                <p>
                    {isRegister
                        ? 'Already have an account? '
                        : "Don't have an account? "}

                    <button
                        type="button"
                        onClick={switchMode}
                        disabled={loading}
                    >
                        {isRegister ? 'Login' : 'Sign Up'}
                    </button>
                </p>

            </div>
        </div>
    )
}

export default Login