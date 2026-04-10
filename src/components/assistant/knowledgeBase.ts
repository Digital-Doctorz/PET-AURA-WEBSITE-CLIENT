import type { KnowledgeEntry, LanguageConfig } from './types'

export const LANGUAGES: LanguageConfig[] = [
  { code: 'en', name: 'English', nativeName: 'English', ttsCode: 'en-US' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', ttsCode: 'hi-IN' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', ttsCode: 'bn-IN' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', ttsCode: 'ta-IN' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', ttsCode: 'te-IN' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', ttsCode: 'mr-IN' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', ttsCode: 'gu-IN' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', ttsCode: 'kn-IN' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', ttsCode: 'ml-IN' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', ttsCode: 'pa-IN' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', ttsCode: 'or-IN' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', ttsCode: 'ur-IN' },
]

export const knowledgeBase: KnowledgeEntry[] = [
  {
    topic: 'copet_overview',
    keywords: ['copet', 'about', 'company', 'brand', 'who', 'what is'],
    content: 'COPET is a premium organic pet supplies brand dedicated to the holistic well-being of your companions. We offer a more natural way to nurture your pets with 100% organic, lab-tested, and certified products. Our sanctuary of premium pet supplies is built on care, design, and sustainability.',
    page: '/',
  },
  {
    topic: 'mission',
    keywords: ['mission', 'story', 'why', 'purpose', 'founded', 'started'],
    content: 'Our mission is empowering pet parents with the world\'s most advanced organic nutrition for a longer, happier life. We started with a simple question: why do our most loyal companions get the most processed ingredients? After years of research, we\'ve developed supplements that bridge the gap between nature and science. Our products are clinically tested organic compounds crafted in small batches for freshness.',
    page: '/#story',
  },
  {
    topic: 'purity',
    keywords: ['purity', 'organic', 'certified', 'lab-tested', 'natural', 'safe', 'quality'],
    content: 'Every COPET ingredient is lab-tested and certified organic with a 99.9% purity rating. We formulate to support the complex metabolic needs of your pets with holistic longevity in mind. Our products have no synthetic fillers - just pure, earth-grown ingredients.',
    page: '/#whycopet',
  },
  {
    topic: 'why_copet',
    keywords: ['why copet', 'generic', 'comparison', 'better', 'difference', 'versus'],
    content: 'Common pet products are loaded with synthetic additives that slowly impact your companion\'s vitality. COPET Pure offers 100% organic ingredients with raw nutrition, unlike generic brands. We provide purity protection where every ingredient is lab-tested and certified, plus holistic longevity support for your pet\'s complex metabolic needs.',
    page: '/#whycopet',
  },
  {
    topic: 'drybath',
    keywords: ['drybath', 'dry bath', 'waterless', 'no water', 'quick clean', 'deodorize', 'sanitize'],
    content: 'DryBath by Copet Essentials is a revolutionary germicidal pet cleaner that deodorises and sanitises without the need for water. Perfect for quick clean-ups and maintaining coat health between full baths. Features include: Aloe Enriched formula to soothe skin, Germicidal Formula that actively kills germs and bacteria, No Water Needed - simply spray and wipe, Deodorizing Action that neutralizes odors at source, and it\'s Safe for Daily Use with a PH-balanced formula. Price: ₹280.00. Available in 200ML and 500ML volumes.',
    page: '/product/1',
    action: 'navigate:/product/1',
  },
  {
    topic: 'bioclin',
    keywords: ['bioclin', 'shelter', 'cleaner', 'kennel', 'cattery', 'disinfect', 'anti-flu'],
    content: 'BioClin is a powerful pet-safe shelter cleaner designed to disinfect animal shelters and enclosures. Its anti-flu germicidal formula is ideal for kennels, catteries, and all pet housing spaces, ensuring a hygienic environment for your best friends. Price: ₹215.00. Has 94 reviews.',
    page: '/product/2',
    action: 'navigate:/product/2',
  },
  {
    topic: 'yummy_yummy',
    keywords: ['yummy', 'treat', 'biscuit', 'digestion', 'dental', 'snack', 'best seller'],
    content: 'Yummy Yummy by Copet Treats is our Best Seller! Oven-fresh digestive biscuits crafted for easier digestion and happier tummies. These treats boost saliva production, promote dental health, and aid digestion using key ingredients like wheat flour, pumpkin, and ripe banana. Price: ₹275.00. Has 214 reviews - our most reviewed product!',
    page: '/product/3',
    action: 'navigate:/product/3',
  },
  {
    topic: 'sorbent',
    keywords: ['sorbent', 'skin', 'moisture', 'sensitive', 'skincare', 'soothe'],
    content: 'Sorbent by Pure Care is a premium pet skincare solution designed to absorb excess moisture and soothe irritated skin. Ideal for pets with sensitive skin or those prone to dampness-related issues. Safe for all pets. Price: ₹270.00. Has 76 reviews.',
    page: '/product/4',
    action: 'navigate:/product/4',
  },
  {
    topic: 'corngel',
    keywords: ['corngel', 'corn', 'gel', 'litter', 'clumping', 'eco', 'biodegradable', 'new'],
    content: 'CornGel by Nature Tech is a revolutionary corn-based gel litter that offers superior odor control and instant clumping. It\'s eco-friendly, biodegradable, and gentle on paws. One of our newest products! Price: ₹400.00. Has 52 reviews.',
    page: '/product/5',
    action: 'navigate:/product/5',
  },
  {
    topic: 'peeoff',
    keywords: ['peeoff', 'pee', 'odor', 'stain', 'neutralizer', 'smell', 'urine'],
    content: 'PeeOff by Express Neutralizer - say goodbye to tough pet stains and odors! Our rapid-action formula neutralizes odors at the source without using harsh chemicals. Price: ₹499.00. Has 112 reviews.',
    page: '/product/6',
    action: 'navigate:/product/6',
  },
  {
    topic: 'deopet',
    keywords: ['deopet', 'fragrance', 'perfume', 'smell', 'fresh', 'floral', 'deodorant'],
    content: 'DEOPET by Fragrance Care infuses your pet\'s coat with a long-lasting, refreshing fragrance. Formulated with natural extracts to keep your pets smelling fresh and floral. Luxury fragrance experience. Price: ₹370.00. Has 88 reviews.',
    page: '/product/7',
    action: 'navigate:/product/7',
  },
  {
    topic: 'all_products',
    keywords: ['products', 'store', 'shop', 'catalog', 'all', 'list', 'collection', 'buy'],
    content: 'We have 7 premium products in our store: DryBath (₹280), BioClin (₹215), Yummy Yummy (₹275), Sorbent (₹270), CornGel (₹400), PeeOff (₹499), and DEOPET (₹370). Categories include Premium Nutrition, Organic Treats, Mindful Play, and Cozy Rest. Brands: WildRoot, Pawsome, GreenTail, and Nature\'s Own.',
    page: '/store',
    action: 'navigate:/store',
  },
  {
    topic: 'featured_collection',
    keywords: ['featured', 'essentials', 'curated', 'top', 'popular'],
    content: 'Our Featured Essentials include: DryBath for quick waterless cleaning, BioClin for shelter hygiene, Yummy Yummy - our best selling treat, and Sorbent for sensitive skin care. These are our most popular products curated for you!',
    page: '/store',
    action: 'navigate:/store',
  },
  {
    topic: 'subscription_box',
    keywords: ['subscription', 'box', 'monthly', 'save', 'offer', 'deal', 'discount'],
    content: 'Our Subscription Box saves you 20% on monthly curated essentials for your pet. It\'s an exclusive offer where you get the best products delivered regularly at a discounted price!',
    page: '/store',
    action: 'navigate:/store',
  },
  {
    topic: 'ingredients',
    keywords: ['ingredients', 'turmeric', 'salmon', 'dandelion', 'kelp', 'natural', 'transparency'],
    content: 'Our ingredients are transparency in every grain! Key ingredients include: Turmeric Root - natural anti-inflammatory that reduces joint pain and boosts cognitive health; Alaskan Salmon - Omega-3 rich purity for coat shine and heart health; Dandelion Leaf - holistic detox support for liver function; Kelp Extract - mineral density rich in iodine and trace minerals for optimal thyroid function.',
    page: '/#ingredients',
    action: 'navigate:/#ingredients',
  },
  {
    topic: 'testimonials',
    keywords: ['review', 'testimonial', 'feedback', 'customer', 'wall of love', 'love', 'community'],
    content: 'Our Wall of Love showcases amazing stories from pet parents! Sarah Mitchell\'s Golden Retriever Bella got her energy back instantly. James Wilson values the purity with no synthetic fillers. Emily Chen\'s Siamese cat Luna loves the supplements and has a vibrant coat. Michael Ross recommends it for working breeds like his German Shepherd Duke. Olivia Thorne\'s French Bulldog Milo had digestion issues resolved in weeks!',
    page: '/#community',
    action: 'navigate:/#community',
  },
  {
    topic: 'pricing',
    keywords: ['price', 'cost', 'how much', 'expensive', 'cheap', 'affordable', 'rate'],
    content: 'Our product prices: DryBath ₹280, BioClin ₹215, Yummy Yummy ₹275, Sorbent ₹270, CornGel ₹400, PeeOff ₹499, DEOPET ₹370. Price range: ₹215 to ₹499. All products are premium quality with organic certification.',
  },
  {
    topic: 'shipping',
    keywords: ['shipping', 'delivery', 'ship', 'deliver', 'when', 'how long'],
    content: 'Shipping information is available on each product page. We strive to deliver our premium organic pet products to your doorstep as quickly as possible. Check individual product pages for specific shipping details.',
  },
  {
    topic: 'contact',
    keywords: ['contact', 'help', 'support', 'email', 'phone', 'reach'],
    content: 'For support, you can visit the Support section which includes Pet Care Guide, Contact Support, and Privacy Policy. You can also sign up for our newsletter to stay updated on the latest COPET products and offers!',
  },
  {
    topic: 'newsletter',
    keywords: ['newsletter', 'subscribe', 'email', 'updates', 'stay updated'],
    content: 'Subscribe to our newsletter by entering your email address in the footer section of our website. Stay updated on the latest COPET products, offers, and pet care tips!',
  },
  {
    topic: 'categories',
    keywords: ['category', 'categories', 'type', 'types', 'kind'],
    content: 'Our product categories include: Premium Nutrition - core health supplements and nutrition products; Organic Treats - natural, oven-fresh treats like Yummy Yummy; Mindful Play - products for pet engagement and wellness; Cozy Rest - comfort and care products for your pets.',
  },
  {
    topic: 'brands',
    keywords: ['brand', 'brands', 'wildroot', 'pawsome', 'greentail'],
    content: 'We carry these trusted brands: WildRoot (our featured brand), Pawsome, GreenTail, and Nature\'s Own. Each brand meets our strict organic certification standards.',
  },
  {
    topic: 'greeting',
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'namaste', 'hola'],
    content: 'Woof! Hello there, friend! I\'m Barkley, your COPET assistant! I know everything about our premium organic pet products. How can I help you today? You can ask me about products, ingredients, prices, or anything about COPET!',
  },
  {
    topic: 'thanks',
    keywords: ['thank', 'thanks', 'thank you', 'appreciate'],
    content: 'Woof woof! You\'re welcome! I\'m always here to help you and your furry friends! Is there anything else you\'d like to know about COPET?',
  },
  {
    topic: 'goodbye',
    keywords: ['bye', 'goodbye', 'see you', 'later', 'quit', 'close'],
    content: 'Woof! It was great chatting with you! Remember, at COPET, your pet\'s well-being is our priority. Come back anytime you need help! Bye bye!',
  },
  {
    topic: 'who_are_you',
    keywords: ['who are you', 'your name', 'what are you', 'bot', 'ai', 'assistant', 'barkley'],
    content: 'I\'m Barkley, the COPET talking dog assistant! I\'m here to help you navigate our website, answer questions about our products, and guide you to find the perfect items for your furry companions. I can speak multiple languages including Hindi, Bengali, Tamil, and more! Just ask me anything!',
  },
]

export const GREETING_MESSAGES = [
  "Woof! I'm Barkley, your COPET guide! Ask me anything about our organic pet products!",
  "Hey there! I'm Barkley! I know everything about COPET. What would you like to know?",
  "Welcome to COPET! I'm Barkley, your friendly assistant. How can I help you and your pet today?",
]

export const FALLBACK_RESPONSES = [
  "Hmm, I'm not quite sure about that, but I'd love to help! Try asking me about our products, ingredients, prices, or COPET's story!",
  "Woof! That's a tricky one. I know all about COPET products, prices, ingredients, and more. What specific topic interests you?",
  "I'd love to help with that! I'm best at answering questions about our organic pet products, prices, and company info. What would you like to know?",
]
