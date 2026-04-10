import { useCallback, useRef } from 'react'
import type { AssistantState } from './types'
import { LANGUAGES } from './knowledgeBase'

interface SpeechEngineProps {
  language: string
  onStateChange: (state: AssistantState) => void
  onTranscript: (text: string) => void
}

export function useSpeechEngine({ language, onStateChange, onTranscript }: SpeechEngineProps) {
  const recognitionRef = useRef<any>(null)
  const synthRef = useRef<SpeechSynthesis | null>(null)
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null)

  const getLangConfig = useCallback(() => {
    return LANGUAGES.find(l => l.code === language) || LANGUAGES[0]
  }, [language])

  const speak = useCallback((text: string) => {
    if (!window.speechSynthesis) return

    window.speechSynthesis.cancel()

    const langConfig = getLangConfig()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = langConfig.ttsCode
    utterance.rate = 1
    utterance.pitch = 1.2
    utterance.volume = 1

    const voices = window.speechSynthesis.getVoices()
    const matchedVoice = voices.find(v => v.lang.startsWith(langConfig.code))
    if (matchedVoice) {
      utterance.voice = matchedVoice
    }

    utterance.onstart = () => onStateChange('talking')
    utterance.onend = () => onStateChange('idle')
    utterance.onerror = () => onStateChange('idle')

    currentUtteranceRef.current = utterance
    synthRef.current = window.speechSynthesis
    window.speechSynthesis.speak(utterance)
  }, [getLangConfig, onStateChange])

  const stopSpeaking = useCallback(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel()
      onStateChange('idle')
    }
  }, [onStateChange])

  const startListening = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRecognition) {
      onTranscript('Speech recognition not supported in this browser. Please type your question instead!')
      return
    }

    if (recognitionRef.current) {
      recognitionRef.current.abort()
    }

    const recognition = new SpeechRecognition()
    const langConfig = getLangConfig()
    recognition.lang = langConfig.ttsCode
    recognition.continuous = false
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    recognition.onstart = () => onStateChange('listening')

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      onStateChange('thinking')
      onTranscript(transcript)
    }

    recognition.onerror = (event: any) => {
      if (event.error !== 'no-speech') {
        onStateChange('idle')
      }
    }

    recognition.onend = () => {
      if (recognitionRef.current) {
        onStateChange('idle')
      }
    }

    recognitionRef.current = recognition

    try {
      recognition.start()
    } catch {
      onStateChange('idle')
    }
  }, [getLangConfig, onStateChange, onTranscript])

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.abort()
      recognitionRef.current = null
      onStateChange('idle')
    }
  }, [onStateChange])

  return { speak, stopSpeaking, startListening, stopListening }
}
