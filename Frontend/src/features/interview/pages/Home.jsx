import React, { useState, useRef } from 'react'
import "../style/home.scss"
import { useInterview } from '../hooks/useInterview.js'
import { useNavigate } from 'react-router'
import ThemeToggle from '../../../components/ThemeToggle.jsx'
import LogoutButton from '../../../components/LogoutButton.jsx'

const Home = () => {

    const { loading, generateReport, reports } = useInterview()
    const [ jobDescription, setJobDescription ] = useState("")
    const [ selfDescription, setSelfDescription ] = useState("")
    const [ resumeFile, setResumeFile ] = useState(null)
    const resumeInputRef = useRef()

    const navigate = useNavigate()

    const handleGenerateReport = async () => {
        const resumeFile = resumeInputRef.current.files[ 0 ]
        const data = await generateReport({ jobDescription, selfDescription, resumeFile })
        if (!data) {
            alert("Failed to generate report. Please make sure you are logged in and try again.")
            return
        }
        navigate(`/interview/${data._id}`)
    }

    if (loading) {
        return (
            <main className='loading-screen'>
                <h1>Generating your interview strategy...</h1>
            </main>
        )
    }

    return (
        <div className='home-page'>

            {/* Sticky Top App Bar */}
            <header className='app-topbar'>
                <div className='app-topbar__inner'>
                    <span className='brand-mark'>
                        <span className='brand-mark__icon' aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
                        </span>
                        Resume Analyzer
                    </span>
                    <div className='app-topbar__right'>
                        <span className='app-topbar__pill'>Workspace</span>
                        <ThemeToggle />
                        <LogoutButton />
                    </div>
                </div>
            </header>

            <main className='home-container'>

                {/* Page Heading */}
                <div className='page-header'>
                    <div className='page-header__text'>
                        <h1>New interview plan</h1>
                        <p>Analyze a target job description against your profile to generate tailored questions, skill gaps, and a study roadmap.</p>
                    </div>
                    {reports.length > 0 && (
                        <div className='page-header__stat'>
                            <span>Saved plans</span>
                            <strong>{reports.length}</strong>
                        </div>
                    )}
                </div>

                {/* 2-Column Asymmetric Builder */}
                <div className='builder-grid'>

                    {/* Left Card - Job Description */}
                    <section className='workspace-card'>
                        <div className='workspace-card__header'>
                            <span className='workspace-card__icon'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                            </span>
                            <h2>Target job description</h2>
                            <span className='badge badge--required'>Required</span>
                        </div>
                        <textarea
                            onChange={(e) => { setJobDescription(e.target.value) }}
                            value={jobDescription}
                            className='workspace-card__textarea'
                            placeholder={`Paste the full job description here...\ne.g. 'Senior Frontend Engineer requires proficiency in React, TypeScript, and large-scale system design...'`}
                            maxLength={5000}
                        />
                        <div className='workspace-card__meta-row'>
                            <span>Include responsibilities and required skills for best results</span>
                            <span className='char-counter'>{jobDescription.length} / 5000</span>
                        </div>
                    </section>

                    {/* Right Card - Candidate Profile */}
                    <section className='workspace-card'>
                        <div className='workspace-card__header'>
                            <span className='workspace-card__icon'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                            </span>
                            <h2>Your profile</h2>
                        </div>

                        {/* Upload Resume */}
                        <div className='upload-section'>
                            <label className='section-label'>
                                <span>Resume document</span>
                                <span className='badge badge--best'>Recommended</span>
                            </label>
                            <label className={`dropzone ${resumeFile ? "dropzone--success" : ""}`} htmlFor='resume'>
                                <span className='dropzone__icon-wrap'>
                                    {!resumeFile ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                    )}
                                </span>
                                {!resumeFile ? (
                                    <>
                                        <p className='dropzone__title'>Click to upload your resume</p>
                                        <p className='dropzone__subtitle'>PDF or DOCX · Max 5MB</p>
                                    </>
                                ) : (
                                    <>
                                        <p className='dropzone__title'>{resumeFile.name}</p>
                                        <p className='dropzone__subtitle'>{(resumeFile.size / 1024 / 1024).toFixed(2)} MB · Click to replace</p>
                                    </>
                                )}

                                <input ref={resumeInputRef} hidden type='file' id='resume' name='resume' accept='.pdf,.docx'
                                    onChange={(e) => {
                                        const file = e.target.files[ 0 ];
                                        if (file) {
                                            setResumeFile(file);
                                        }
                                    }} />
                            </label>
                        </div>

                        <div className='or-divider'><span>OR</span></div>

                        {/* Quick Self-Description */}
                        <div className='self-description'>
                            <label className='section-label' htmlFor='selfDescription'>
                                <span>Quick self-description</span>
                            </label>
                            <textarea
                                onChange={(e) => { setSelfDescription(e.target.value) }}
                                id='selfDescription'
                                name='selfDescription'
                                className='workspace-card__textarea workspace-card__textarea--short'
                                placeholder="Briefly outline your experience, key skills, and years in the field..."
                            />
                        </div>
                    </section>
                </div>

                {/* Action Bar */}
                <div className='action-bar'>
                    <div className='action-bar__hint'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
                        <span>Provide either a <strong>resume</strong> or a <strong>self-description</strong>. Generation takes roughly 20–30 seconds.</span>
                    </div>
                    <button
                        onClick={handleGenerateReport}
                        className='generate-btn'>
                        Generate interview plan
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                    </button>
                </div>

                {/* Recent Reports */}
                {reports.length > 0 && (
                    <section className='recent-reports'>
                        <div className='recent-reports__header'>
                            <h2>Recent interview plans</h2>
                            <span>{reports.length} total</span>
                        </div>
                        <ul className='reports-list'>
                            {reports.map(report => {
                                const scoreClass = report.matchScore >= 80 ? 'score--high' : report.matchScore >= 60 ? 'score--mid' : 'score--low'
                                return (
                                    <li key={report._id} className='report-item' onClick={() => navigate(`/interview/${report._id}`)}>
                                        <div className='report-item__top'>
                                            <div>
                                                <h3>{report.title || 'Untitled Position'}</h3>
                                                <p className='report-meta'>{report.createdAt ? new Date(report.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : 'Unknown Date'}</p>
                                            </div>
                                            <svg className='report-item__arrow' xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                                        </div>
                                        <div className='report-item__footer'>
                                            <div className='report-item__score-row'>
                                                <span>Match score</span>
                                                <span className={`score-value ${scoreClass}`}>{report.matchScore}%</span>
                                            </div>
                                            <div className='score-track'>
                                                <div
                                                    className={`score-fill ${scoreClass}`}
                                                    style={{ width: `${Math.max(0, Math.min(100, report.matchScore || 0))}%` }}
                                                />
                                            </div>
                                        </div>
                                    </li>
                                )
                            })}
                        </ul>
                    </section>
                )}
            </main>
        </div>
    )
}

export default Home
