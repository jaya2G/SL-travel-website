import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send } from 'lucide-react'

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [messages, setMessages] = useState([
        { role: 'ai', text: 'Ayubowan! I am your personal Sri Lanka travel concierge. How can I assist you in planning your dream journey today?' }
    ])
    const [input, setInput] = useState('')

    const handleSend = () => {
        if (!input.trim()) return
        setMessages([...messages, { role: 'user', text: input }])
        setInput('')

        // Mock AI response
        setTimeout(() => {
            setMessages(prev => [...prev, { role: 'ai', text: "That sounds wonderful. I can recommend some exclusive itinerary options for you. Would you prefer a focus on wildlife, culture, or relaxation?" }])
        }, 1000)
    }

    return (
        <>
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(true)}
                style={{
                    position: 'fixed',
                    bottom: '2rem',
                    right: '2rem',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'var(--color-sand-gold)',
                    color: 'var(--color-deep-ocean)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                    zIndex: 999,
                    border: 'none',
                    cursor: 'pointer'
                }}
            >
                <MessageCircle size={28} />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        style={{
                            position: 'fixed',
                            bottom: '7rem',
                            right: '2rem',
                            width: '350px',
                            height: '500px',
                            background: '#fff',
                            borderRadius: '20px',
                            boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                            zIndex: 1000,
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column'
                        }}
                    >
                        <div style={{ background: 'var(--color-deep-ocean)', color: 'white', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h3 style={{ fontSize: '1.1rem' }}>Travel Concierge</h3>
                                <div style={{ fontSize: '0.8rem', opacity: 0.8, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                    <span style={{ width: '8px', height: '8px', background: '#4ade80', borderRadius: '50%' }} /> Online
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} style={{ color: 'white' }}><X size={20} /></button>
                        </div>

                        <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', background: '#f9f9f9' }}>
                            {messages.map((msg, i) => (
                                <div key={i} style={{
                                    alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                                    background: msg.role === 'user' ? 'var(--color-deep-ocean)' : 'white',
                                    color: msg.role === 'user' ? 'white' : 'var(--color-deep-ocean)',
                                    padding: '1rem',
                                    borderRadius: '12px',
                                    maxWidth: '80%',
                                    boxShadow: msg.role === 'ai' ? '0 2px 10px rgba(0,0,0,0.05)' : 'none',
                                    borderBottomRightRadius: msg.role === 'user' ? '2px' : '12px',
                                    borderBottomLeftRadius: msg.role === 'ai' ? '2px' : '12px'
                                }}>
                                    {msg.text}
                                </div>
                            ))}
                        </div>

                        <div style={{ padding: '1rem', borderTop: '1px solid #eee', display: 'flex', gap: '0.5rem' }}>
                            <input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Ask about Sri Lanka..."
                                style={{ flex: 1, padding: '0.8rem', borderRadius: '50px', border: '1px solid #ddd', outline: 'none' }}
                            />
                            <button onClick={handleSend} style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--color-sand-gold)', color: 'var(--color-deep-ocean)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Send size={18} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

export default Chatbot
