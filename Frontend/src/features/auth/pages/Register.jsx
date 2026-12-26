import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import "../auth.form.scss"
import { useAuth } from '../hooks/useAuth'
import ThemeToggle from '../../../components/ThemeToggle.jsx'


const BrandLogo = () => (
    <span className="brand-mark">
        <span className="brand-mark__icon" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
        </span>
        Resume Analyzer
    </span>
)

const Register = () => {

    const navigate = useNavigate()

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const { loading, handleRegister } = useAuth()
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await handleRegister({ username, email, password })
            navigate("/")
        } catch (error) {
            alert(error.response?.data?.message || "Registration failed")
        }
    }

    if (loading) {
        return (
            <main className='loading-screen'>
                <h1>Creating your account...</h1>
            </main>
        )
    }

    return (
        <div className="auth-page">
            <aside className="auth-aside">
                <BrandLogo />
                <div className="auth-aside__content">
                    <h2 className="auth-aside__headline">Turn any job posting into a focused prep plan.</h2>
                    <p className="auth-aside__sub">Compare your experience directly against role requirements and walk into your interview knowing what to expect.</p>
                    <ul className="auth-aside__features">
                        <li>
                            <span className="auth-aside__check">
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                            </span>
                            Instant PDF parsing in memory with zero clutter
                        </li>
                        <li>
                            <span className="auth-aside__check">
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                            </span>
                            Day-by-day preparation roadmap tailored to your gaps
                        </li>
                        <li>
                            <span className="auth-aside__check">
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                            </span>
                            Saved history so every application stays organized
                        </li>
                    </ul>
                </div>
                <span className="auth-aside__meta">INTERVIEW WORKSPACE</span>
            </aside>

            <main className="auth-main">
                <div className="auth-main__topbar">
                    <span className="mobile-brand"><BrandLogo /></span>
                    <span />
                    <ThemeToggle />
                </div>

                <div className="auth-shell">
                    <div className="auth-header">
                        <h1>Create your account</h1>
                        <p>Start building tailored interview plans and ATS-friendly resumes.</p>
                    </div>
                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label htmlFor="username">Username</label>
                            <input
                                onChange={(e) => { setUsername(e.target.value) }}
                                type="text" id="username" name='username' placeholder='Your name or handle' />
                        </div>
                        <div className="input-group">
                            <label htmlFor="email">Email address</label>
                            <input
                                onChange={(e) => { setEmail(e.target.value) }}
                                type="email" id="email" name='email' placeholder='you@example.com' />
                        </div>
                        <div className="input-group">
                            <label htmlFor="password">Password</label>
                            <input
                                onChange={(e) => { setPassword(e.target.value) }}
                                type="password" id="password" name='password' placeholder='Choose a password' />
                        </div>
                        <button className='button primary-button'>Create account</button>
                    </form>
                    <p className="auth-footer">Already have an account? <Link to={"/login"}>Sign in</Link></p>
                </div>
            </main>
        </div>
    )
}

export default Register
