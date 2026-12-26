import React, { useContext } from "react"
import { useNavigate } from "react-router"
import { useAuth } from "../features/auth/hooks/useAuth"
import { InterviewContext } from "../features/interview/interview.context"

const LogoutButton = () => {
    const { handleLogout } = useAuth()
    const interview = useContext(InterviewContext)
    const navigate = useNavigate()

    const onLogout = async () => {
        try {
            await handleLogout()
        } catch (error) {
            console.error(error)
        } finally {
            interview?.setReport(null)
            interview?.setReports([])
            navigate("/login")
        }
    }

    return (
        <button
            type="button"
            className="logout-btn"
            onClick={onLogout}
            aria-label="Log out"
            title="Log out"
        >
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
            <span className="logout-btn__label">Log out</span>
        </button>
    )
}

export default LogoutButton
