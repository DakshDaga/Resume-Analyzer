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

const Login = () => {
    const navigate = useNavigate()
    const { loading, handleLogin } = useAuth()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await handleLogin({ email, password })
            navigate('/')
        } catch (error) {
            alert(error.response?.data?.message || "Login failed")
        }
    }

    if (loading) {
        return (
            <main className='loading-screen'>
                <h1>Signing you in...</h1>
            </main>
        )
    }

    return (
        <div className="auth-page">
            <aside className="auth-aside">
                <BrandLogo />
                <div className="auth-aside__content">
                    <h2 className="auth-aside__headline">Prepare for interviews with clarity and precision.</h2>
                    <p className="auth-aside__sub">Upload your resume against any job description to get role-specific questions, gap analysis, and a structured study plan.</p>
                    <ul className="auth-aside__features">
                        <li>
                            <span className="auth-aside__check">
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                            </span>
                            Technical &amp; behavioral questions with model answers
                        </li>
                        <li>
                            <span className="auth-aside__check">
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                            </span>
                            Prioritized skill gaps and match score breakdown
                        </li>
                        <li>
                            <span className="auth-aside__check">
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                            </span>
                            Tailored ATS-ready resume PDF exports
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
                        <h1>Welcome back</h1>
                        <p>Sign in to access your saved interview plans and tailored resumes.</p>
                    </div>
                    <form className="auth-form" onSubmit={handleSubmit}>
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
                                type="password" id="password" name='password' placeholder='Enter your password' />
                        </div>
                        <button className='button primary-button'>Sign in</button>
                    </form>
                    <p className="auth-footer">Don't have an account? <Link to={"/register"}>Create one</Link></p>
                </div>
            </main>
        </div>
    )
}

export default Login
