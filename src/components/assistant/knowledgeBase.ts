import type { KnowledgeEntry, LanguageConfig } from './types'

export const LANGUAGES: LanguageConfig[] = [
  { code: 'en', name: 'English', nativeName: 'English', ttsCode: 'en-IN' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', ttsCode: 'hi-IN' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', ttsCode: 'kn-IN' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', ttsCode: 'ta-IN' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', ttsCode: 'te-IN' },
]

export const knowledgeBase: KnowledgeEntry[] = [
  {
    topic: 'pet_aura_overview',
    keywords: ['pet aura', 'petaura', 'about', 'company', 'brand', 'who', 'what is', 'grooming'],
    content: 'Pet Aura is a professional pet grooming service based in Bengaluru, India. We specialize in keeping pets clean, healthy, and well-groomed. Our services include bathing, hair trimming, nail clipping, and customized grooming packages. Customers can easily book appointments online, choose services, and add extras as needed. Our experienced groomers ensure a safe, comfortable experience, making pet grooming simple, reliable, and convenient for pet owners.',
    page: '/',
  },
  {
    topic: 'services_overview',
    keywords: ['services', 'grooming', 'service', 'offer', 'what do you offer', 'packages'],
    content: 'We offer 6 professional pet grooming services: 1) Minor Service - ₹1,299 for 1 hour - Includes a full pet refresh with light trimming in sanitary and sensitive areas. 2) Spa / Quick Clean - ₹850 for 1 hour - A refreshing bath with shampoo, conditioner, and basic grooming. 3) Full Service - ₹1,599 for 1 hour - A complete grooming package with bath, full-body trimming, styling, and hygiene care. 4) Full Service without Bath - ₹1,099 for 1 hour - Complete trimming, shaping, and hygiene care without the bath. 5) Baby Service - ₹899 for 1 hour - Gentle, baby-safe grooming with a soft trim, warm blow-dry, and calming aroma finish. 6) Plain Trim - ₹899 for 1 hour - Quick full-body trim with blow-dry and aroma finish.',
    page: '/#services',
    action: 'navigate:/#services',
  },
  {
    topic: 'minor_service',
    keywords: ['minor service', 'minor', 'hygiene', 'sanitary', 'light trim'],
    content: 'Minor Service costs ₹1,299 and takes 1 hour. It includes a full pet refresh with light trimming in sanitary and sensitive areas for hygiene. The service includes: Bathing with shampoo and conditioner, towel dry, blow dry, de-shedding, comb and brush, ear cleaning, eye cleaning, nail clipping, oral spray, paw wax, aroma finish, minor trimming, under paws, belly area, sanitary trim, and ear hair removal.',
    page: '/service-page/minor-service',
    action: 'navigate:/service-page/minor-service',
  },
  {
    topic: 'spa_quick_clean',
    keywords: ['spa', 'quick clean', 'quick cleaning', 'basic grooming', 'bath'],
    content: 'Spa / Quick Clean costs ₹850 and takes 1 hour. It is a refreshing bath with shampoo, conditioner, and basic grooming to keep your pet clean and pampered. The service includes: Bathing with shampoo and conditioner, towel dry, blow dry, de-shedding, comb and brush, ear cleaning, eye cleaning, nail clipping, oral spray, paw wax, and aroma finish.',
    page: '/service-page/spa-quick-clean',
    action: 'navigate:/service-page/spa-quick-clean',
  },
  {
    topic: 'full_service',
    keywords: ['full service', 'full', 'complete', 'complete grooming', 'styling'],
    content: 'Full Service costs ₹1,599 and takes 1 hour. It is a complete grooming package with bath, full-body trimming, styling, and hygiene care for a neat, fresh appearance. The service includes: Bathing with shampoo and conditioner, towel dry, blow dry, de-shedding, comb and brush, ear cleaning, eye cleaning, nail clipping, oral spray, paw wax, aroma finish, full grooming, full body trim, and shaping and styling.',
    page: '/service-page/full-service',
    action: 'navigate:/service-page/full-service',
  },
  {
    topic: 'full_service_without_bath',
    keywords: ['full service without bath', 'trim only', 'without bath', 'dry trim'],
    content: 'Full Service without Bath costs ₹1,099 and takes 1 hour. It is complete trimming, shaping, and hygiene care without the bath, ideal for recently bathed pets. The service includes: Full grooming, full body trim, shaping and styling, nail clipping, ear cleaning, eye cleaning, paw wax, aroma finish, and sanitary trim.',
    page: '/service-page/full-service-without-bath',
    action: 'navigate:/service-page/full-service-without-bath',
  },
  {
    topic: 'baby_service',
    keywords: ['baby service', 'baby', 'gentle', 'puppy', 'kitten', 'soft trim'],
    content: 'Baby Service costs ₹899 and takes 1 hour. It is gentle, baby-safe grooming with a soft trim, warm blow-dry, and a calming aroma finish for a clean, fresh appearance. The service includes: Bathing with shampoo and conditioner, towel dry, blow dry, soft trim, aroma finish, nail clipping, ear cleaning, and eye cleaning.',
    page: '/service-page/baby-service',
    action: 'navigate:/service-page/baby-service',
  },
  {
    topic: 'plain_trim',
    keywords: ['plain trim', 'quick trim', 'trim', 'tidy', 'fresh'],
    content: 'Plain Trim costs ₹899 and takes 1 hour. It is a quick full-body trim with blow-dry and aroma finish for a tidy and fresh appearance. The service includes: Full body trim, blow dry, aroma finish, comb and brush, and nail clipping.',
    page: '/service-page/plain-trim',
    action: 'navigate:/service-page/plain-trim',
  },
  {
    topic: 'about_us',
    keywords: ['about us', 'about', 'team', 'groomer', 'professional', 'certified'],
    content: 'At Pet Aura, we believe grooming is more than just a haircut - it is a spa day for your best friend. Our certified pet stylists use premium, hypoallergenic shampoos, gentle handling techniques, and modern styling to ensure your pet leaves our salon happy, healthy, and looking fabulous. Our key features include: Expert services for your pet\'s health and wellbeing, comfort of home with stress-free grooming, expert stylists who combine skill and care, 1-on-1 attention with no cages or crowded salons, time-saving convenience as we come to you, premium grooming experience with high-quality products, and care that glows - more than grooming, it\'s a loving experience.',
    page: '/#about',
    action: 'navigate:/#about',
  },
  {
    topic: 'team',
    keywords: ['team', 'groomer', 'guy', 'tom', 'shaniya', 'riley', 'staff', 'professionals'],
    content: 'Meet our experienced paw professionals! We have 4 certified groomers: Guy Deever, Tom Gil, Shaniya Aaron, and Riley Noy. Each groomer is dedicated to providing safe, gentle, and professional grooming care for your beloved pets.',
    page: '/#team',
    action: 'navigate:/#team',
  },
  {
    topic: 'contact',
    keywords: ['contact', 'address', 'location', 'phone', 'email', 'book', 'appointment', 'reach'],
    content: 'You can contact Pet Aura at: Address - HM World City Rd, Royal LakeFront Phase-3 North, JP Nagar 9th Phase, J. P. Nagar, Bengaluru, Kothnur, Karnataka 560108, India. Email - contact@petaura.care. Phone - +91 861 840 6311. You can book an appointment online through our website or call us directly. Our contact form is available on the website.',
    page: '/#contact',
    action: 'navigate:/#contact',
  },
  {
    topic: 'pricing',
    keywords: ['price', 'cost', 'how much', 'rates', 'fee', 'charge'],
    content: 'Our pet grooming service prices: Minor Service ₹1,299, Spa / Quick Clean ₹850, Full Service ₹1,599, Full Service without Bath ₹1,099, Baby Service ₹899, and Plain Trim ₹899. All services take 1 hour each.',
    page: '/#services',
    action: 'navigate:/#services',
  },
  {
    topic: 'testimonials',
    keywords: ['review', 'testimonial', 'feedback', 'customer', 'story', 'pet owner'],
    content: 'We have real stories from pet owners. Our customers say: "Use this space to share a testimonial quote about the business, its products or its services. Insert a quote from a real customer or client here to build trust and win over site visitors." Your pet\'s well-being is our priority. We\'re here to support you and your furry family members every step of the way.',
    page: '/#testimonials',
    action: 'navigate:/#testimonials',
  },
  {
    topic: 'booking',
    keywords: ['book', 'appointment', 'schedule', 'reserve', 'slot', 'time'],
    content: 'You can book a pet grooming appointment with Pet Aura by visiting our website and using the contact form, or by calling us at +91 861 840 6311. We offer flexible scheduling and will come to you for a convenient, stress-free grooming experience at your home.',
    page: '/#contact',
    action: 'navigate:/#contact',
  },
  {
    topic: 'terms',
    keywords: ['terms', 'conditions', 'policy', 'cancellation', 'refund'],
    content: 'Our terms and conditions: Bookings must be made in advance. Free cancellation up to 24 hours before appointment. Late cancellations or no-shows may be charged. Pet owners must inform us of any medical conditions, allergies, or aggressive behavior prior to the appointment. We reserve the right to refuse service if a pet poses a safety risk. If you are not satisfied, please contact us within 24 hours and we will review and resolve the issue.',
    page: '/#terms',
    action: 'navigate:/#terms',
  },
  {
    topic: 'greeting',
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'namaste', 'namaskar', 'hola'],
    content: 'Woof! Hello there! I am Barkley, your Pet Aura assistant! I know everything about our professional pet grooming services in Bengaluru. How can I help you today? You can ask me about our services, prices, booking, location, or anything about Pet Aura!',
  },
  {
    topic: 'thanks',
    keywords: ['thank', 'thanks', 'thank you', 'appreciate', 'dhanyavad'],
    content: 'Woof woof! You are welcome! I am always here to help you and your furry friends. Is there anything else you would like to know about Pet Aura grooming services?',
  },
  {
    topic: 'goodbye',
    keywords: ['bye', 'goodbye', 'see you', 'later', 'quit', 'close', 'alvida'],
    content: 'Woof! It was great chatting with you! Remember, at Pet Aura, your pet\'s well-being is our priority. Come back anytime you need help with grooming services. Bye bye!',
  },
  {
    topic: 'who_are_you',
    keywords: ['who are you', 'your name', 'what are you', 'bot', 'ai', 'assistant', 'barkley'],
    content: 'I am Barkley, the Pet Aura talking dog assistant! I am here to help you navigate our website, answer questions about our grooming services, and guide you to find the perfect service for your furry companions. I can speak multiple languages including English, Hindi, Kannada, and Tamil. Just ask me anything!',
  },
]

export const GREETING_MESSAGES = [
  "Woof! I'm Barkley, your Pet Aura guide! Ask me anything about our grooming services!",
  "Hey there! I'm Barkley! I know everything about Pet Aura grooming. What would you like to know?",
  "Welcome to Pet Aura! I'm Barkley, your friendly assistant. How can I help you and your pet today?",
]

export const FALLBACK_RESPONSES = [
  "Hmm, I'm not quite sure about that, but I'd love to help! Try asking me about our grooming services, prices, booking, or Pet Aura's location!",
  "Woof! That's a tricky one. I know all about Pet Aura grooming services, prices, and booking. What specific topic interests you?",
  "I'd love to help with that! I'm best at answering questions about our pet grooming services, prices, appointment booking, and company info. What would you like to know?",
]
