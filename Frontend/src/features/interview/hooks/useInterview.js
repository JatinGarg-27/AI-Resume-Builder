import { getAllInterviewReports, generateInterviewReport, getInterviewReportById, generateResumePdf } from "../services/interview.api"
import { useContext, useEffect, useState } from "react"
import { InterviewContext } from "../interview.context"
import { useParams } from "react-router"


export const useInterview = () => {

    const context = useContext(InterviewContext)
    const { interviewId } = useParams()

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports, error, setError } = context

    // Only the resume download uses its own busy flag, so a download never replaces the report with the loading screen.
    const [ downloading, setDownloading ] = useState(false)

    const getErrorMessage = (err) => err?.response?.data?.message || "Something went wrong. Please try again."

    // The PDF request uses responseType "blob", so an error body from the server arrives as a Blob.
    // Read the JSON message out of it.
    const getBlobErrorMessage = async (err) => {
        const data = err?.response?.data
        if (data instanceof Blob) {
            try {
                const parsed = JSON.parse(await data.text())
                if (parsed?.message) return parsed.message
            } catch {
                // not JSON: fall through to the generic message
            }
            return "Could not generate your resume. Please try again."
        }
        return getErrorMessage(err)
    }

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true)
        setError(null)
        try {
            const response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (error) {
            setError(getErrorMessage(error))
            return null
        } finally {
            setLoading(false)
        }
    }

    const getReportById = async (interviewId) => {
        setLoading(true)
        setError(null)
        try {
            const response = await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (error) {
            setError(getErrorMessage(error))
            return null
        } finally {
            setLoading(false)
        }
    }

    const getReports = async () => {
        setLoading(true)
        setError(null)
        try {
            const response = await getAllInterviewReports()
            setReports(response.interviewReports)
            return response.interviewReports
        } catch (error) {
            setError(getErrorMessage(error))
            return null
        } finally {
            setLoading(false)
        }
    }

    const getResumePdf = async (interviewReportId) => {
        if (downloading) return
        setDownloading(true)
        setError(null)
        let url
        try {
            const response = await generateResumePdf({ interviewReportId })
            url = window.URL.createObjectURL(new Blob([ response ], { type: "application/pdf" }))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
        }
        catch (error) {
            setError(await getBlobErrorMessage(error))
        } finally {
            if (url) setTimeout(() => window.URL.revokeObjectURL(url), 1000)
            setDownloading(false)
        }
    }

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        } else {
            getReports()
        }
    }, [ interviewId ])

    return { loading, downloading, report, reports, error, generateReport, getReportById, getReports, getResumePdf }

}
