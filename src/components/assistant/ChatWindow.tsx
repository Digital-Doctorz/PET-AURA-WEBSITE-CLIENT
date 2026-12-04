import { useState, useRef, useEffect } from 'react'
import { Send, Mic, MicOff, Volume2, VolumeX, Globe, X, Minimize2 } from 'lucide-react'
import type { Message } from './types'
import { LANGUAGES } from './knowledgeBase'

interface ChatWindowProps {
  messages: Message[]
  isOpen: boolean
  isListening: boolean
  isSpeaking: boolean
  language: string
  onSendMessage: (text: string) => void
  onToggleListening: () => void
  onToggleSpeaking: () => void
  onLanguageChange: (lang: string) => void
  onClose: () => void
  onMinimize: () => void
}

export default function ChatWindow({
  messages,
  isOpen,
  isListening,
  isSpeaking,
  language,
  onSendMessage,
  onToggleListening,
  onToggleSpeaking,
  onLanguageChange,
  onClose,
  onMinimize,
}: ChatWindowProps) {
  const [input, setInput] = useState('')
  const [showLangPicker, setShowLangPicker] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300)
    }
  }, [isOpen])

  const handleSend = () => {
    const text = input.trim()
    if (!text) return
    onSendMessage(text)
    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (!isOpen) return null

  const currentLang = LANGUAGES.find(l => l.code === language) || LANGUAGES[0]

  return (
    <div className="assistant-chat-window">
      <div className="chat-header">
        <div className="chat-header-left">
          <div className="chat-header-avatar">
            <svg viewBox="0 0 40 40" width="32" height="32">
              <circle cx="20" cy="20" r="18" fill="#F4A460" />
              <ellipse cx="20" cy="22" rx="10" ry="8" fill="#FFDAB9" />
              <circle cx="15" cy="17" r="2.5" fill="white" />
              <circle cx="25" cy="17" r="2.5" fill="white" />
              <circle cx="15" cy="17" r="1.5" fill="#4A3728" />
              <circle cx="25" cy="17" r="1.5" fill="#4A3728" />
              <ellipse cx="20" cy="21" rx="2" ry="1.5" fill="#1A1A1A" />
              <ellipse cx="12" cy="14" rx="4" ry="6" fill="#D2691E" transform="rotate(-15 12 14)" />
              <ellipse cx="28" cy="14" rx="4" ry="6" fill="#D2691E" transform="rotate(15 28 14)" />
            </svg>
          </div>
          <div>
            <h3 className="chat-header-title">Barkley</h3>
            <span className="chat-header-subtitle">Pet Aura Assistant</span>
          </div>
        </div>
        <div className="chat-header-actions">
          <button onClick={onToggleSpeaking} className="chat-icon-btn" title={isSpeaking ? 'Stop voice' : 'Enable voice'}>
            {isSpeaking ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
          <button onClick={onMinimize} className="chat-icon-btn" title="Minimize">
            <Minimize2 size={16} />
          </button>
          <button onClick={onClose} className="chat-icon-btn" title="Close">
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="chat-lang-bar">
        <button
          className="chat-lang-toggle"
          onClick={() => setShowLangPicker(!showLangPicker)}
        >
          <Globe size={14} />
          <span>{currentLang.nativeName}</span>
        </button>
        {showLangPicker && (
          <div className="chat-lang-dropdown">
            {LANGUAGES.map(lang => (
              <button
                key={lang.code}
                className={`chat-lang-option ${lang.code === language ? 'active' : ''}`}
                onClick={() => {
                  onLanguageChange(lang.code)
                  setShowLangPicker(false)
                }}
              >
                <span className="lang-native">{lang.nativeName}</span>
                <span className="lang-english">{lang.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`chat-message ${msg.role}`}>
            {msg.role === 'assistant' && (
              <div className="message-avatar">
                <svg viewBox="0 0 30 30" width="24" height="24">
                  <circle cx="15" cy="15" r="13" fill="#F4A460" />
                  <ellipse cx="15" cy="17" rx="7" ry="5" fill="#FFDAB9" />
                  <circle cx="11" cy="12" r="2" fill="white" />
                  <circle cx="19" cy="12" r="2" fill="white" />
                  <circle cx="11" cy="12" r="1.2" fill="#4A3728" />
                  <circle cx="19" cy="12" r="1.2" fill="#4A3728" />
                  <ellipse cx="15" cy="15.5" rx="1.5" ry="1" fill="#1A1A1A" />
                </svg>
              </div>
            )}
            <div className="message-content">
              <p>{msg.content}</p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <button
          className={`chat-mic-btn ${isListening ? 'listening' : ''}`}
          onClick={onToggleListening}
          title={isListening ? 'Stop listening' : 'Start voice input'}
        >
          {isListening ? <MicOff size={18} /> : <Mic size={18} />}
        </button>
        <input
          ref={inputRef}
          type="text"
          className="chat-input"
          placeholder={isListening ? 'Listening...' : 'Ask Barkley anything...'}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isListening}
        />
        <button
          className="chat-send-btn"
          onClick={handleSend}
          disabled={!input.trim()}
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  )
}
