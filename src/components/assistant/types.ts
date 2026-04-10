export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface KnowledgeEntry {
  topic: string
  keywords: string[]
  content: string
  page?: string
  action?: string
}

export interface LanguageConfig {
  code: string
  name: string
  nativeName: string
  ttsCode: string
}

export type AssistantState = 'idle' | 'listening' | 'thinking' | 'talking'
