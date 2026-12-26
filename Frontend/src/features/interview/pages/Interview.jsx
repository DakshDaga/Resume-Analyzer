import React, { useState } from 'react'
import '../style/interview.scss'
import { useInterview } from '../hooks/useInterview.js'
import { useNavigate, useParams } from 'react-router'
import ThemeToggle from '../../../components/ThemeToggle.jsx'
import LogoutButton from '../../../components/LogoutButton.jsx'



const NAV_ITEMS = [
    { id: 'technical', label: 'Technical Questions', subtitle: 'Role-specific depth questions with interviewer intent and model answers.', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>) },
    { id: 'behavioral', label: 'Behavioral Questions', subtitle: 'Leadership, collaboration, and problem-solving prompts tailored to your background.', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>) },
    { id: 'roadmap', label: 'Road Map', subtitle: 'Structured day-by-day preparation plan focused on closing your key gaps.', icon: (<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11" /></svg>) },
]

// ── Sub-components ───────────────────────────────────────────────────────────
const QuestionCard = ({ item, index }) => {
    const [ open, setOpen ] = useState(index === 0)
    return (
        <div className={`q-card ${open ? 'q-card--open' : ''}`}>
            <div className='q-card__header' onClick={() => setOpen(o => !o)}>
                <span className='q-card__index'>{String(index + 1).padStart(2, '0')}</span>
                <p className='q-card__question'>{item.question}</p>
                <span className={`q-card__chevron ${open ? 'q-card__chevron--open' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg>
                </span>
            </div>
            {open && (
                <div className='q-card__body'>
                    <div className='q-card__block q-card__block--intention'>
                        <span className='q-card__tag q-card__tag--intention'>Interviewer Intention</span>
                        <p>{item.intention}</p>
                    </div>
                    <div className='q-card__block q-card__block--answer'>
                        <span className='q-card__tag q-card__tag--answer'>Model Answer</span>
                        <p>{item.answer}</p>
                    </div>
                </div>
            )}
        </div>
    )
}

const RoadMapDay = ({ day }) => (
    <div className='roadmap-day'>
        <span className='roadmap-day__node'>{String(day.day).padStart(2, '0')}</span>
        <div className='roadmap-day__card'>
            <div className='roadmap-day__header'>
                <h3 className='roadmap-day__focus'>{day.focus}</h3>
                <span className='roadmap-day__label'>Day {day.day}</span>
            </div>
            <ul className='roadmap-day__tasks'>
                {day.tasks.map((task, i) => (
                    <li key={i}>
                        <span className='roadmap-day__bullet'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><polyline points="9 12 11 14 15 10" /></svg>
                        </span>
                        <span>{task}</span>
                    </li>
                ))}
            </ul>
        </div>
    </div>
)

// ── Main Component ───────────────────────────────────────────────────────────
const Interview = () => {
    const [ activeNav, setActiveNav ] = useState('technical')
    const { report, loading, getResumePdf } = useInterview()
    const { interviewId } = useParams()
    const navigate = useNavigate()

    if (loading || !report) {
        return (
            <main className='loading-screen'>
                <h1>Loading your interview plan...</h1>
            </main>
        )
    }

    const score = Math.max(0, Math.min(100, Number(report.matchScore) || 0))
    const scoreColor =
        score >= 80 ? 'score--high' :
            score >= 60 ? 'score--mid' : 'score--low'

    const scoreLabel =
        score >= 80 ? 'Strong match for this role' :
            score >= 60 ? 'Moderate match for this role' : 'Needs targeted preparation'

    const radius = 50
    const circumference = 2 * Math.PI * radius
    const strokeDashoffset = circumference - (score / 100) * circumference

    const counts = {
        technical: report.technicalQuestions.length,
        behavioral: report.behavioralQuestions.length,
        roadmap: report.preparationPlan.length,
    }

    return (
        <div className='interview-shell'>

            {/* Sticky Top Bar */}
            <header className='interview-topbar'>
                <div className='interview-topbar__left'>
                    <button
                        type="button"
                        className='back-btn'
                        onClick={() => navigate('/')}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                        Plans
                    </button>
                    <span className='interview-topbar__divider' />
                    <h1 className='interview-topbar__title'>{report.title || 'Interview Plan'}</h1>
                </div>

                <div className='interview-topbar__right'>
                    <span className={`score-pill ${scoreColor}`}>{score}% match</span>
                    <ThemeToggle />
                    <LogoutButton />
                    <button
                        onClick={() => { getResumePdf(interviewId) }}
                        className='button primary-button'>
                        <svg width="14" height="14" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                        Download Resume
                    </button>
                </div>
            </header>

            {/* 3-Pane Workspace Body */}
            <div className='interview-body'>

                {/* Left Nav Rail */}
                <nav className='interview-nav'>
                    <p className='interview-nav__label'>Sections</p>
                    {NAV_ITEMS.map(item => (
                        <button
                            key={item.id}
                            className={`interview-nav__item ${activeNav === item.id ? 'interview-nav__item--active' : ''}`}
                            onClick={() => setActiveNav(item.id)}
                        >
                            <span className='interview-nav__icon'>{item.icon}</span>
                            <span className='interview-nav__text'>{item.label}</span>
                            <span className='interview-nav__count'>{counts[item.id]}</span>
                        </button>
                    ))}
                </nav>

                {/* Center Content */}
                <main className='interview-content'>
                    <div className='interview-content__inner'>
                        {activeNav === 'technical' && (
                            <section>
                                <div className='content-header'>
                                    <div>
                                        <h2>Technical Questions</h2>
                                        <p>{NAV_ITEMS[0].subtitle}</p>
                                    </div>
                                    <span className='content-header__count'>{report.technicalQuestions.length} questions</span>
                                </div>
                                <div className='q-list'>
                                    {report.technicalQuestions.map((q, i) => (
                                        <QuestionCard key={i} item={q} index={i} />
                                    ))}
                                </div>
                            </section>
                        )}

                        {activeNav === 'behavioral' && (
                            <section>
                                <div className='content-header'>
                                    <div>
                                        <h2>Behavioral Questions</h2>
                                        <p>{NAV_ITEMS[1].subtitle}</p>
                                    </div>
                                    <span className='content-header__count'>{report.behavioralQuestions.length} questions</span>
                                </div>
                                <div className='q-list'>
                                    {report.behavioralQuestions.map((q, i) => (
                                        <QuestionCard key={i} item={q} index={i} />
                                    ))}
                                </div>
                            </section>
                        )}

                        {activeNav === 'roadmap' && (
                            <section>
                                <div className='content-header'>
                                    <div>
                                        <h2>Preparation Road Map</h2>
                                        <p>{NAV_ITEMS[2].subtitle}</p>
                                    </div>
                                    <span className='content-header__count'>{report.preparationPlan.length}-day plan</span>
                                </div>
                                <div className='roadmap-list'>
                                    {report.preparationPlan.map((day) => (
                                        <RoadMapDay key={day.day} day={day} />
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                </main>

                {/* Right Insights Sidebar */}
                <aside className='interview-sidebar'>

                    {/* Match Score Gauge */}
                    <div className='insight-card'>
                        <p className='insight-card__label'>Match Score</p>
                        <div className='match-gauge'>
                            <div className='match-gauge__wrap'>
                                <svg className='match-gauge__svg' viewBox='0 0 120 120'>
                                    <circle className='match-gauge__track' cx='60' cy='60' r={radius} />
                                    <circle
                                        className={`match-gauge__arc ${scoreColor}`}
                                        cx='60'
                                        cy='60'
                                        r={radius}
                                        strokeDasharray={circumference}
                                        strokeDashoffset={strokeDashoffset}
                                    />
                                </svg>
                                <div className='match-gauge__center'>
                                    <span className='match-gauge__value'>{score}</span>
                                    <span className='match-gauge__unit'>percent</span>
                                </div>
                            </div>
                            <p className={`match-gauge__caption ${scoreColor}`}>{scoreLabel}</p>
                        </div>
                    </div>

                    {/* Skill Gaps */}
                    <div className='insight-card'>
                        <p className='insight-card__label'>Skill Gaps ({report.skillGaps.length})</p>
                        <div className='skill-gaps-list'>
                            {report.skillGaps.map((gap, i) => (
                                <div key={i} className={`skill-chip skill-chip--${gap.severity}`}>
                                    <span className='skill-chip__left'>
                                        <span className='skill-chip__dot' />
                                        <span className='skill-chip__name'>{gap.skill}</span>
                                    </span>
                                    <span className='skill-chip__severity'>{gap.severity}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                </aside>
            </div>
        </div>
    )
}

export default Interview
