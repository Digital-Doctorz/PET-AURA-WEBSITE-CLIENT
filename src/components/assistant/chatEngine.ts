import { knowledgeBase, GREETING_MESSAGES, FALLBACK_RESPONSES } from './knowledgeBase'
import type { KnowledgeEntry } from './types'

function normalizeText(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim()
}

function calculateRelevance(query: string, entry: KnowledgeEntry): number {
  const normalizedQuery = normalizeText(query)
  const queryWords = normalizedQuery.split(' ').filter(w => w.length > 2)

  let score = 0

  for (const keyword of entry.keywords) {
    const normalizedKeyword = normalizeText(keyword)
    if (normalizedQuery.includes(normalizedKeyword)) {
      score += 10
    }
    for (const word of queryWords) {
      if (normalizedKeyword.includes(word) || word.includes(normalizedKeyword)) {
        score += 3
      }
    }
  }

  for (const word of queryWords) {
    if (normalizeText(entry.content).includes(word)) {
      score += 1
    }
  }

  if (normalizedQuery.includes('navigate') || normalizedQuery.includes('go to') || normalizedQuery.includes('show') || normalizedQuery.includes('take me')) {
    if (entry.page) score += 5
  }

  return score
}

export interface ChatResponse {
  content: string
  action?: string
}

export function generateResponse(query: string): ChatResponse {
  const normalizedQuery = normalizeText(query)

  // Greeting detection in multiple languages
  const greetingWords = ['hi', 'hello', 'hey', 'namaste', 'namaskar', 'hola', 'good morning', 'good evening', 'good afternoon', 'namaskara', 'vanakkam']
  if (greetingWords.some(word => normalizedQuery.match(new RegExp(`\\b${word}\\b`)))) {
    const greeting = GREETING_MESSAGES[Math.floor(Math.random() * GREETING_MESSAGES.length)]
    return { content: greeting }
  }

  // Navigation patterns for Pet Aura website sections
  const navigationPatterns: Record<string, { keywords: string[]; page: string; response: string }> = {
    store: { keywords: ['go to store', 'show store', 'open store', 'shop page', 'store page', 'take me to store', 'services page', 'grooming services'], page: '/store', response: 'Woof! Let me take you to our services page! Here are all our professional pet grooming services!' },
    home: { keywords: ['go home', 'home page', 'main page', 'go to home', 'back to home', 'landing page'], page: '/', response: 'Taking you back to the Pet Aura homepage!' },
    about: { keywords: ['about us', 'about page', 'team', 'groomer', 'our story'], page: '/#about', response: 'Let me show you our About Us section!' },
    services: { keywords: ['services', 'grooming services', 'service page', 'show services'], page: '/#services', response: 'Let me take you to our grooming services section!' },
    contact: { keywords: ['contact us', 'contact page', 'location', 'address', 'book appointment', 'book'], page: '/#contact', response: 'Taking you to our Contact Us section!' },
    testimonials: { keywords: ['testimonials', 'reviews', 'wall of love', 'customer stories'], page: '/#testimonials', response: 'Taking you to our testimonials section!' },
  }

  for (const nav of Object.values(navigationPatterns)) {
    for (const kw of nav.keywords) {
      if (normalizedQuery.includes(kw)) {
        return { content: nav.response, action: `navigate:${nav.page}` }
      }
    }
  }

  const scores = knowledgeBase.map(entry => ({
    entry,
    score: calculateRelevance(query, entry),
  }))

  scores.sort((a, b) => b.score - a.score)

  const bestMatch = scores[0]

  if (bestMatch && bestMatch.score > 3) {
    return {
      content: bestMatch.entry.content,
      action: bestMatch.entry.action,
    }
  }

  if (bestMatch && bestMatch.score > 1) {
    return {
      content: bestMatch.entry.content,
      action: bestMatch.entry.action,
    }
  }

  return {
    content: FALLBACK_RESPONSES[Math.floor(Math.random() * FALLBACK_RESPONSES.length)],
  }
}
