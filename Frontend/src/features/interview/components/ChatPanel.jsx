import React, { useState, useRef, useEffect } from 'react'
import { sendChatMessage } from '../services/interview.api'

const ChatPanel = ({ interviewId, open, onClose }) => {
    const [ messages, setMessages ] = useState([])
    const [ input, setInput ] = useState('')
    const [ sending, setSending ] = useState(false)
    const [ error, setError ] = useState(null)
    const messagesEndRef = useRef(null)

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [ messages, open ])

    const handleSend = async () => {
        const text = input.trim()
        if (!text || sending) return

        setMessages(prev => [ ...prev, { role: 'user', text } ])
        setInput('')
        setSending(true)
        setError(null)

        try {
            const response = await sendChatMessage({ interviewId, message: text })
            setMessages(prev => [ ...prev, { role: 'assistant', text: response.reply } ])
        } catch (err) {
            setError(err?.response?.data?.message || 'Something went wrong. Please try again.')
        } finally {
            setSending(false)
        }
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSend()
        }
    }

    return (
        <>
            <div className={`chat-overlay ${open ? 'chat-overlay--open' : ''}`} onClick={onClose} />
            <aside className={`chat-panel ${open ? 'chat-panel--open' : ''}`}>
                <div className='chat-panel__header'>
                    <h3>Ask AI Coach</h3>
                    <button className='chat-panel__close' onClick={onClose} aria-label='Close chat'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                    </button>
                </div>

                <div className='chat-panel__messages'>
                    {messages.length === 0 && (
                        <p className='chat-panel__empty'>Ask about any of your interview questions, and I'll answer grounded in your resume and this report.</p>
                    )}
                    {messages.map((m, i) => (
                        <div key={i} className={`chat-message chat-message--${m.role}`}>
                            {m.text}
                        </div>
                    ))}
                    {sending && <div className='chat-message chat-message--assistant chat-message--pending'>Thinking...</div>}
                    <div ref={messagesEndRef} />
                </div>

                {error && <p className='chat-panel__error'>{error}</p>}

                <div className='chat-panel__input-row'>
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder='Type your question...'
                        rows={1}
                    />
                    <button
                        className='chat-panel__send'
                        onClick={handleSend}
                        disabled={sending || !input.trim()}
                        aria-label='Send message'
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2z" /></svg>
                    </button>
                </div>
            </aside>
        </>
    )
}

export default ChatPanel
