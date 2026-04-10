import { useState, useCallback, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DogAvatar from './DogAvatar'
import ChatWindow from './ChatWindow'
import { useSpeechEngine } from './speechEngine'
import { generateResponse } from './chatEngine'
import { GREETING_MESSAGES } from './knowledgeBase'
import type { Message, AssistantState } from './types'

export default function DogAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [state, setState] = useState<AssistantState>('idle')
  const [language, setLanguage] = useState('en')
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [hasGreeted, setHasGreeted] = useState(false)
  const navigate = useNavigate()
  const messageCountRef = useRef(0)

  const handleStateChange = useCallback((newState: AssistantState) => {
    setState(newState)
  }, [])

  const handleTranscript = useCallback((text: string) => {
    handleUserMessage(text)
  }, [])

  const { speak, stopSpeaking, startListening, stopListening } = useSpeechEngine({
    language,
    onStateChange: handleStateChange,
    onTranscript: handleTranscript,
  })

  const addMessage = useCallback((role: 'user' | 'assistant', content: string) => {
    messageCountRef.current += 1
    const msg: Message = {
      id: `msg-${messageCountRef.current}-${Date.now()}`,
      role,
      content,
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, msg])
    return msg
  }, [])

  const handleUserMessage = useCallback((text: string) => {
    addMessage('user', text)

    setState('thinking')

    setTimeout(() => {
      const response = generateResponse(text)
      addMessage('assistant', response.content)

      if (response.action?.startsWith('navigate:')) {
        const path = response.action.replace('navigate:', '')
        setTimeout(() => {
          navigate(path)
        }, 1500)
      }

      if (voiceEnabled) {
        speak(response.content)
      } else {
        setState('idle')
      }
    }, 500 + Math.random() * 500)
  }, [addMessage, navigate, speak, voiceEnabled])

  const handleSendMessage = useCallback((text: string) => {
    stopListening()
    stopSpeaking()
    handleUserMessage(text)
  }, [handleUserMessage, stopListening, stopSpeaking])

  const handleToggleListening = useCallback(() => {
    if (state === 'listening') {
      stopListening()
    } else {
      stopSpeaking()
      startListening()
    }
  }, [state, stopListening, stopSpeaking, startListening])

  const handleToggleSpeaking = useCallback(() => {
    setVoiceEnabled(prev => {
      if (prev) stopSpeaking()
      return !prev
    })
  }, [stopSpeaking])

  const handleOpen = useCallback(() => {
    setIsOpen(true)
    if (!hasGreeted) {
      setHasGreeted(true)
      const greeting = GREETING_MESSAGES[Math.floor(Math.random() * GREETING_MESSAGES.length)]
      addMessage('assistant', greeting)
      if (voiceEnabled) {
        setTimeout(() => speak(greeting), 300)
      }
    }
  }, [hasGreeted, addMessage, speak, voiceEnabled])

  const handleClose = useCallback(() => {
    setIsOpen(false)
    stopSpeaking()
    stopListening()
    setState('idle')
  }, [stopSpeaking, stopListening])

  const handleMinimize = useCallback(() => {
    setIsOpen(false)
    stopSpeaking()
    setState('idle')
  }, [stopSpeaking])

  useEffect(() => {
    return () => {
      stopSpeaking()
      stopListening()
    }
  }, [stopSpeaking, stopListening])

  return (
    <div className="dog-assistant-container">
      <ChatWindow
        messages={messages}
        isOpen={isOpen}
        isListening={state === 'listening'}
        isSpeaking={voiceEnabled}
        language={language}
        onSendMessage={handleSendMessage}
        onToggleListening={handleToggleListening}
        onToggleSpeaking={handleToggleSpeaking}
        onLanguageChange={setLanguage}
        onClose={handleClose}
        onMinimize={handleMinimize}
      />

      <div className="dog-avatar-container">
        {!isOpen && messages.length > 0 && (
          <div className="dog-notification-badge">
            {messages.length}
          </div>
        )}

        {!isOpen && state === 'idle' && (
          <div className="dog-speech-bubble">
            <span>Ask me anything!</span>
          </div>
        )}

        <div className={`dog-avatar-wrapper ${isOpen ? 'dog-hidden' : ''}`}>
          <DogAvatar
            state={state}
            size={60}
            onClick={handleOpen}
          />
        </div>
      </div>
    </div>
  )
}
