import { useCallback, useRef, useEffect, useState } from 'react'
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
  const [voicesLoaded, setVoicesLoaded] = useState(false)
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([])

  // Load available voices when speech synthesis is ready
  useEffect(() => {
    if (!window.speechSynthesis) return

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices()
      setAvailableVoices(voices)
      setVoicesLoaded(true)
    }

    // Chrome fires 'voiceschanged' event
    window.speechSynthesis.onvoiceschanged = loadVoices
    loadVoices()

    return () => {
      window.speechSynthesis.onvoiceschanged = null
    }
  }, [])

  const getLangConfig = useCallback(() => {
    return LANGUAGES.find(l => l.code === language) || LANGUAGES[0]
  }, [language])

  const findBestVoice = useCallback(
    (langCode: string): SpeechSynthesisVoice | undefined => {
      if (availableVoices.length === 0) return undefined

      // Try to find an exact match for the language
      const exactMatch = availableVoices.find(v => v.lang.startsWith(langCode.split('-')[0]))
      if (exactMatch) return exactMatch

      // Try broader match (e.g., 'en' for 'en-IN')
      const baseCode = langCode.split('-')[0]
      const broadMatch = availableVoices.find(v => v.lang.startsWith(baseCode))
      if (broadMatch) return broadMatch

      return undefined
    },
    [availableVoices]
  )

  const speak = useCallback(
    (text: string) => {
      if (!window.speechSynthesis) {
        console.warn('Speech synthesis not supported')
        onStateChange('idle')
        return
      }

      window.speechSynthesis.cancel()

      const langConfig = getLangConfig()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = langConfig.ttsCode
      utterance.rate = 0.95
      utterance.pitch = 1.1
      utterance.volume = 1

      // Try to find and set a voice for the selected language
      const bestVoice = findBestVoice(langConfig.ttsCode)
      if (bestVoice) {
        utterance.voice = bestVoice
        console.log(`Using voice: ${bestVoice.name} (${bestVoice.lang})`)
      } else {
        console.warn(`No voice found for ${langConfig.ttsCode}, using default`)
      }

      utterance.onstart = () => {
        onStateChange('talking')
      }
      utterance.onend = () => {
        onStateChange('idle')
      }
      utterance.onerror = (event) => {
        console.error('Speech synthesis error:', event.error)
        onStateChange('idle')
      }

      currentUtteranceRef.current = utterance
      synthRef.current = window.speechSynthesis
      window.speechSynthesis.speak(utterance)
    },
    [getLangConfig, findBestVoice, onStateChange]
  )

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

  return { speak, stopSpeaking, startListening, stopListening, voicesLoaded }
}
