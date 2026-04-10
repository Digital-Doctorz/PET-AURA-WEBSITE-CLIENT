import { useEffect, useState } from 'react'
import type { AssistantState } from './types'

interface DogAvatarProps {
  state: AssistantState
  size?: number
  onClick?: () => void
}

export default function DogAvatar({ state, size = 64, onClick }: DogAvatarProps) {
  const [tailWag, setTailWag] = useState(0)
  const [mouthOpen, setMouthOpen] = useState(0)
  const [earTwitch, setEarTwitch] = useState(0)
  const [blink, setBlink] = useState(false)

  useEffect(() => {
    const tailInterval = setInterval(() => {
      setTailWag(Math.sin(Date.now() / (state === 'idle' ? 300 : 120)) * (state === 'idle' ? 5 : 15))
    }, 16)
    return () => clearInterval(tailInterval)
  }, [state])

  useEffect(() => {
    if (state === 'talking') {
      const mouthInterval = setInterval(() => {
        setMouthOpen(Math.abs(Math.sin(Date.now() / 80)) * 6)
      }, 16)
      return () => clearInterval(mouthInterval)
    } else {
      setMouthOpen(0)
    }
  }, [state])

  useEffect(() => {
    if (state === 'listening') {
      const earInterval = setInterval(() => {
        setEarTwitch(Math.sin(Date.now() / 200) * 3)
      }, 16)
      return () => clearInterval(earInterval)
    } else {
      const earIdle = setInterval(() => {
        setEarTwitch(Math.sin(Date.now() / 2000) * 1)
      }, 16)
      return () => clearInterval(earIdle)
    }
  }, [state])

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true)
      setTimeout(() => setBlink(false), 150)
    }, 3000 + Math.random() * 2000)
    return () => clearInterval(blinkInterval)
  }, [])

  const scale = size / 64

  return (
    <div
      className="dog-avatar cursor-pointer transition-transform hover:scale-110 active:scale-95"
      onClick={onClick}
      style={{ width: size * 1.5, height: size * 1.5 }}
    >
      <svg
        viewBox="0 0 100 100"
        width={size * 1.5}
        height={size * 1.5}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="bodyGrad" cx="50%" cy="40%" r="50%">
            <stop offset="0%" stopColor="#F4A460" />
            <stop offset="100%" stopColor="#D2691E" />
          </radialGradient>
          <radialGradient id="bellyGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFDAB9" />
            <stop offset="100%" stopColor="#F4A460" />
          </radialGradient>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.2" />
          </filter>
        </defs>

        <g transform={`scale(${scale})`} filter="url(#shadow)">
          <g transform={`translate(${50 / scale - 50}, ${50 / scale - 50})`}>
            <g transform="translate(50, 50)">

              <g transform={`rotate(${tailWag}, -18, 5)`}>
                <path
                  d="M -18 5 Q -30 -15 -25 -30 Q -22 -35 -20 -28 Q -18 -15 -15 5"
                  fill="url(#bodyGrad)"
                  stroke="#C4722A"
                  strokeWidth="0.5"
                />
              </g>

              <ellipse cx="0" cy="12" rx="22" ry="20" fill="url(#bodyGrad)" />

              <ellipse cx="0" cy="18" rx="14" ry="12" fill="url(#bellyGrad)" />

              <ellipse cx="0" cy="-5" rx="18" ry="16" fill="url(#bodyGrad)" />

              <ellipse cx="-12" cy="-3" rx="8" ry="6" fill="#F4A460" opacity="0.6" />
              <ellipse cx="12" cy="-3" rx="8" ry="6" fill="#F4A460" opacity="0.6" />

              <g transform={`rotate(${earTwitch}, -14, -18)`}>
                <ellipse cx="-14" cy="-22" rx="7" ry="12" fill="#D2691E" transform="rotate(-15, -14, -22)" />
                <ellipse cx="-14" cy="-21" rx="4" ry="8" fill="#FF9999" transform="rotate(-15, -14, -21)" />
              </g>
              <g transform={`rotate(${-earTwitch}, 14, -18)`}>
                <ellipse cx="14" cy="-22" rx="7" ry="12" fill="#D2691E" transform="rotate(15, 14, -22)" />
                <ellipse cx="14" cy="-21" rx="4" ry="8" fill="#FF9999" transform="rotate(15, 14, -21)" />
              </g>

              <ellipse cx="0" cy="-8" rx="12" ry="10" fill="#FFDAB9" />

              {blink ? (
                <>
                  <line x1="-9" y1="-10" x2="-5" y2="-10" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
                  <line x1="5" y1="-10" x2="9" y2="-10" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <ellipse cx="-7" cy="-10" rx="3.5" ry="4" fill="white" />
                  <ellipse cx="7" cy="-10" rx="3.5" ry="4" fill="white" />
                  <ellipse cx="-7" cy="-9.5" rx="2.2" ry="2.5" fill="#4A3728" />
                  <ellipse cx="7" cy="-9.5" rx="2.2" ry="2.5" fill="#4A3728" />
                  <ellipse cx="-6.5" cy="-10" rx="0.8" ry="0.8" fill="white" />
                  <ellipse cx="7.5" cy="-10" rx="0.8" ry="0.8" fill="white" />
                </>
              )}

              {state === 'thinking' && (
                <>
                  <circle cx="-14" cy="-14" r="1.5" fill="none" stroke="#FF6B6B" strokeWidth="1" opacity="0.6">
                    <animate attributeName="r" values="1;3;1" dur="1s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.6;0;0.6" dur="1s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="-10" cy="-18" r="1" fill="none" stroke="#4ECDC4" strokeWidth="1" opacity="0.4">
                    <animate attributeName="r" values="0.5;2;0.5" dur="1.2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.4;0;0.4" dur="1.2s" repeatCount="indefinite" />
                  </circle>
                </>
              )}

              <ellipse cx="0" cy="-4" rx="3" ry="2" fill="#1A1A1A" />

              {state === 'listening' ? (
                <g>
                  <path d="M -5 0 Q -3 -2 0 -1 Q 3 -2 5 0" fill="none" stroke="#1A1A1A" strokeWidth="1.5" />
                  <circle cx="-7" cy="-2" r="2" fill="#FF6B6B" opacity="0.3">
                    <animate attributeName="opacity" values="0.3;0.7;0.3" dur="0.5s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="7" cy="-2" r="2" fill="#FF6B6B" opacity="0.3">
                    <animate attributeName="opacity" values="0.3;0.7;0.3" dur="0.5s" repeatCount="indefinite" />
                  </circle>
                </g>
              ) : (
                <path
                  d={`M -4 ${1 + mouthOpen * 0.3} Q 0 ${3 + mouthOpen} 4 ${1 + mouthOpen * 0.3}`}
                  fill={mouthOpen > 2 ? '#8B0000' : '#1A1A1A'}
                  stroke="#1A1A1A"
                  strokeWidth="1"
                />
              )}

              <ellipse cx="-3" cy="-2" rx="1.5" ry="1" fill="#FF6B6B" opacity="0.3" />
              <ellipse cx="3" cy="-2" rx="1.5" ry="1" fill="#FF6B6B" opacity="0.3" />

              <ellipse cx="-20" cy="5" rx="4" ry="3" fill="#F4A460" transform="rotate(-20, -20, 5)" />
              <ellipse cx="20" cy="5" rx="4" ry="3" fill="#F4A460" transform="rotate(20, 20, 5)" />

              {state === 'talking' && (
                <>
                  <circle cx="15" cy="-18" r="1" fill="#FFE66D">
                    <animate attributeName="opacity" values="0;1;0" dur="0.6s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="18" cy="-20" r="0.7" fill="#FF6B6B">
                    <animate attributeName="opacity" values="0;1;0" dur="0.8s" repeatCount="indefinite" />
                  </circle>
                </>
              )}

              {state === 'idle' && (
                <circle cx="20" cy="-15" r="1.5" fill="#FF6B6B" opacity="0">
                  <animate attributeName="opacity" values="0;0.5;0" dur="2s" repeatCount="indefinite" />
                </circle>
              )}
            </g>
          </g>
        </g>
      </svg>

      {state === 'listening' && (
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse" />
      )}
    </div>
  )
}
