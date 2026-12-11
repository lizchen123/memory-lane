import { useEffect, useState } from 'react'
import {
  ArrowLeft, ArrowRight, BookHeart, Camera, Check, ChevronRight, Flower2,
  Heart, Home, Lightbulb, MessageCircle, Mic, Puzzle,
  Send, Sparkles, Sun, Users, Images,
} from 'lucide-react'

const photos = {
  family: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=85',
  flowers: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85',
  coast: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=900&q=85',
  baking: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85',
}

const today = new Date()
const dateLabel = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(today)
const greeting = today.getHours() < 12 ? 'morning' : today.getHours() < 17 ? 'afternoon' : 'evening'

const navigation = [
  { label: 'Home', path: '/', icon: Home },
  { label: "Let's Chat", path: '/chat', icon: MessageCircle },
  { label: 'Daily Questions', path: '/questions', icon: Sun },
  { label: 'Fun Activities', path: '/activities', icon: Puzzle },
  { label: 'My Memories', path: '/memories', icon: Images },
]

const activities = [
  { title: "Let's Chat", description: "Have a friendly conversation and share what's on your mind.", action: 'Start chatting', path: '/chat', icon: MessageCircle, color: 'sage' },
  { title: 'Daily Questions', description: 'Take a little moment to think about your day.', action: 'Answer a question', path: '/questions', icon: Sun, color: 'butter' },
  { title: 'Fun Activities', description: 'Explore fun puzzles, matching games, and more.', action: 'Explore activities', path: '/activities', icon: Puzzle, color: 'lavender' },
  { title: 'My Memories', description: 'Look through familiar photographs and special moments.', action: 'Visit your memories', path: '/memories', icon: Images, color: 'rose' },
]

const memories = [
  { title: 'A lovely afternoon together', detail: 'Family · Summer 2023', image: photos.family, alt: 'Family spending time together outdoors' },
  { title: 'Flowers from the garden', detail: 'Favorite Things · Spring 2023', image: photos.flowers, alt: 'A bouquet of soft pink flowers' },
  { title: 'A day by the sea', detail: 'Places · Summer 2022', image: photos.coast, alt: 'A peaceful view of the coast' },
  { title: 'Something made with love', detail: 'Hobbies · Autumn 2022', image: photos.baking, alt: 'A warm and welcoming kitchen' },
]

function Link({ to, children, className = '', ...props }) {
  return <a href={`#${to}`} className={className} {...props}>{children}</a>
}

function Brand() {
  return <Link to="/" className="brand" aria-label="Memory Lane home"><span className="brand-mark"><Flower2 size={26} strokeWidth={1.7} /></span><span>memory lane<small>A LITTLE JOY, EVERY DAY</small></span></Link>
}

function Header({ path }) {
  return <header className="site-header"><div className="header-inner">
    <Brand />
    <nav className="main-nav" aria-label="Main navigation">
      {navigation.map(({ label, path: href, icon: Icon }) => <Link key={href} to={href} className={`nav-link ${path === href || (href === '/activities' && path === '/activities/matching') ? 'active' : ''}`} aria-current={path === href ? 'page' : undefined}><Icon size={18} strokeWidth={1.8} /><span>{label}</span></Link>)}
    </nav>
    <Link to="/family" className="family-link"><Heart size={17} /> <span>For family</span></Link>
  </div></header>
}

function PageIntro({ eyebrow, title, description }) {
  return <div className="page-intro"><div className="eyebrow"><Sparkles size={15} /> {eyebrow}</div><h1>{title}</h1><p>{description}</p></div>
}

function ActivityCard({ item }) {
  const Icon = item.icon
  return <Link to={item.path} className={`activity-card ${item.color}`}>
    <span className="activity-icon"><Icon size={30} strokeWidth={1.6} /></span>
    <span className="card-sparkle"><Sparkles size={19} strokeWidth={1.5} /></span>
    <h3>{item.title}</h3><p>{item.description}</p>
    <span className="card-action">{item.action} <ArrowRight size={18} /></span>
  </Link>
}

function HomePage() {
  return <>
    <section className="welcome-row"><div><div className="eyebrow"><Sun size={16} /> A LITTLE MOMENT FOR YOU</div><h1>Good {greeting}, Margaret<span className="heading-dot">.</span></h1><p>It's lovely to see you. What would you like to do today?</p></div><div className="date-pill"><Sun size={19} /> {dateLabel}</div></section>
    <section className="hero">
      <div className="hero-copy"><div className="hero-tag"><span /> LET'S CHAT · HERE FOR YOU</div><h2>A little conversation<br /><em>can brighten the day.</em></h2><p>I'd love to hear how you're doing today. Let's spend a little time together.</p><Link to="/chat" className="button button-dark">Start chatting <ArrowRight size={19} /></Link><div className="hero-note"><span className="tiny-avatar"><Heart size={14} fill="currentColor" /></span> A friendly face, whenever you need one</div></div>
      <div className="hero-image" role="img" aria-label="Sunlight shining through a peaceful green forest"><div className="image-note"><span className="note-icon"><MessageCircle size={20} /></span><span><strong>There's always time</strong><small>for a little hello.</small></span><Heart size={17} /></div></div>
    </section>
    <section className="activities-section"><div className="section-heading"><div><div className="eyebrow"><Flower2 size={15} /> A LITTLE SOMETHING FOR YOU</div><h2>How would you like to spend your time?</h2><p>Choose whatever feels right for you today.</p></div><span className="section-doodle"><Sparkles size={25} /></span></div><div className="activity-grid">{activities.map(item => <ActivityCard key={item.title} item={item} />)}</div></section>
    <div className="closing-note"><Heart size={17} /> Made for moments that matter <span>·</span> Take your day at your own pace.</div>
  </>
}

function ChatPage() {
  return <><PageIntro eyebrow="A FRIENDLY CHAT" title="It's nice to spend time together." description="A little conversation can make any day brighter." />
    <section className="chat-panel"><div className="chat-header"><span className="companion-avatar"><Flower2 size={29} /></span><div><h2>Your companion</h2><p>Here to listen, whenever you'd like</p></div><span className="online-label"><span /> Here with you</span></div>
      <div className="conversation"><div className="conversation-date">TODAY, A LITTLE MOMENT TOGETHER</div><div className="message-row"><span className="mini-avatar"><Flower2 size={18} /></span><div className="bubble companion">Hello, Margaret! I'm so glad you're here. How are you feeling today?</div></div><div className="message-row own"><div className="bubble">I'm feeling pretty good. It's a lovely day outside.</div></div><div className="message-row"><span className="mini-avatar"><Flower2 size={18} /></span><div className="bubble companion">It really is a lovely day for a little sunshine. Is there anything you'd like to talk about?</div></div></div>
      <div className="chat-compose"><label htmlFor="chat-input">Your message</label><div className="compose-row"><input id="chat-input" placeholder="Write a little message..." /><button className="icon-button" type="button" disabled aria-label="Microphone (coming soon)"><Mic size={23} /></button><button className="button button-dark" type="button" disabled>Send <Send size={18} /></button></div><p>This is a preview. Chat and voice features are not available yet.</p></div>
    </section></>
}

function QuestionsPage() {
  return <><PageIntro eyebrow="A MOMENT TO REFLECT" title="A little question for you." description="Take your time. There's no rush!" />
    <section className="question-panel"><div className="question-top"><span className="round-illustration butter"><Sun size={30} /></span><span className="progress-label">QUESTION 2 OF 5</span></div><div className="progress-track"><span /></div><h2>What did you have for<br className="desktop-break" /> breakfast today?</h2><p>Choose whatever sounds familiar, or skip this one.</p><div className="answer-grid">{['Toast or cereal', 'Eggs or something warm', 'Fruit or yogurt', "Something else"].map((answer, index) => <button type="button" disabled className="answer-card" key={answer}><span>{['🍞', '🍳', '🍓', '☕'][index]}</span>{answer}<ChevronRight size={20} /></button>)}</div><button className="text-button" type="button" disabled>Skip this question <ArrowRight size={18} /></button><p className="preview-note">Answering questions is coming soon.</p></section>
  </>
}

const games = [
  { title: 'Picture Matching', description: 'Find the pictures that go together.', icon: Images, color: 'sage', path: '/activities/matching' },
  { title: 'Categorization', description: 'Sort familiar things into groups.', icon: Flower2, color: 'butter' },
  { title: 'Complete the Phrase', description: 'Finish a familiar saying or two.', icon: MessageCircle, color: 'lavender' },
  { title: 'Word Association', description: 'Find the words that belong together.', icon: Lightbulb, color: 'rose' },
]

function ActivitiesPage() {
  return <><PageIntro eyebrow="A LITTLE PLAYTIME" title="Let's do something fun." description="A little play, a little discovery, and lots of time to enjoy it." /><div className="game-grid">{games.map(({ title, description, icon: Icon, color, path }) => <article className={`game-card ${color}`} key={title}><span className="game-icon"><Icon size={36} strokeWidth={1.5} /></span><h2>{title}</h2><p>{description}</p>{path ? <Link to={path} className="card-action">Take a look <ArrowRight size={18} /></Link> : <span className="coming-soon">Coming soon</span>}</article>)}</div><div className="gentle-banner"><Heart size={23} /><div><strong>There’s no right pace.</strong><p>Just pick something that makes you smile.</p></div></div></>
}

function MatchingPage() {
  return <><Link to="/activities" className="back-link"><ArrowLeft size={18} /> Back to activities</Link><PageIntro eyebrow="A LITTLE PLAYTIME" title="Picture Matching" description="Take a look at the pictures and find the ones that belong together." /><section className="matching-panel"><div className="matching-heading"><div><h2>Find a matching pair</h2><p>Take your time and enjoy the little things.</p></div><span className="soft-label"><Sparkles size={16} /> Just for fun</span></div><div className="matching-grid">{[['🌼', 'Flower'], ['🍋', 'Lemon'], ['🦋', 'Butterfly'], ['🌼', 'Flower'], ['🦋', 'Butterfly'], ['🍋', 'Lemon']].map(([emoji, label], index) => <div className="matching-tile" key={`${label}-${index}`} aria-label={label}>{emoji}</div>)}</div><p className="preview-note">This is a little preview. The game is coming soon.</p></section></>
}

function MemoriesPage() {
  return <><PageIntro eyebrow="THE STORIES WE CHERISH" title="Let's look back at some special moments." description="A little collection of people, places, and things close to your heart." /><div className="category-row" aria-label="Memory categories"><span className="category active"><Images size={17} /> All memories</span><span className="category"><Users size={17} /> Family</span><span className="category"><Sun size={17} /> Places</span><span className="category"><Flower2 size={17} /> Hobbies</span><span className="category"><Heart size={17} /> Favorite Things</span></div><div className="memory-grid">{memories.map(memory => <article className="memory-card" key={memory.title}><img src={memory.image} alt={memory.alt} /><div><span className="memory-detail">{memory.detail}</span><h2>{memory.title}</h2><span className="memory-caption">A moment to remember <Heart size={16} /></span></div></article>)}</div><div className="gentle-banner"><BookHeart size={24} /><div><strong>Every memory is a little treasure.</strong><p>These are examples of the moments your family can add for you.</p></div></div></>
}

function Field({ label, placeholder, wide = false }) {
  return <label className={wide ? 'field wide' : 'field'}><span>{label}</span><input placeholder={placeholder} /></label>
}

function FamilyPage() {
  return <><Link to="/" className="back-link"><ArrowLeft size={18} /> Back to home</Link><PageIntro eyebrow="FOR FAMILY & LOVED ONES" title="Make this space feel like home." description="A few familiar details can make every visit to Memory Lane feel a little more personal." /><div className="family-layout"><aside className="family-aside"><span className="round-illustration sage"><Heart size={27} /></span><h2>Made with love, for them.</h2><p>Share the little things that make your person who they are. You can take this one step at a time.</p><div><Check size={17} /> Familiar faces and places</div><div><Check size={17} /> Favorite things and stories</div><div><Check size={17} /> Moments worth remembering</div></aside><form className="family-form" onSubmit={event => event.preventDefault()}>
    <div className="form-section"><div className="form-heading"><span><Users size={21} /></span><div><h2>A little about them</h2><p>Let's start with the basics.</p></div></div><div className="field-grid"><Field label="First name" placeholder="e.g. Margaret" /><Field label="What do they like to be called?" placeholder="e.g. Maggie" /><Field label="A little about them" placeholder="Share a few words about their story" wide /></div></div>
    <div className="form-section"><div className="form-heading"><span><Flower2 size={21} /></span><div><h2>Interests and hobbies</h2><p>What brings a smile to their face?</p></div></div><div className="field-grid"><Field label="Interests and hobbies" placeholder="e.g. gardening, knitting, walks" wide /><Field label="Favorite activities" placeholder="e.g. baking together" /><Field label="Favorite music" placeholder="e.g. jazz, old favorites" /><Field label="Favorite foods" placeholder="e.g. apple pie" /></div></div>
    <div className="form-section"><div className="form-heading"><span><Heart size={21} /></span><div><h2>People and memories</h2><p>The people and moments that mean the most.</p></div></div><div className="field-grid"><Field label="Important family members" placeholder="Names and relationships" wide /><Field label="A special memory" placeholder="Share a favorite story or place" wide /></div></div>
    <div className="form-section"><div className="form-heading"><span><Camera size={21} /></span><div><h2>Personal photographs</h2><p>Familiar photos can help bring lovely memories to life.</p></div></div><div className="upload-placeholder"><Camera size={27} /><strong>A place for treasured photos</strong><span>Photo uploads will be available in the future.</span></div></div>
    <div className="form-footer"><p>This is a preview. Your details won't be saved yet.</p><button className="button button-dark" type="button" disabled>Save details <ArrowRight size={18} /></button></div>
  </form></div></>
}

function Footer() {
  return <footer className="site-footer"><span><Flower2 size={18} /> memory lane</span><p>A little joy, every day.</p><Link to="/family">A note for family <ArrowRight size={15} /></Link></footer>
}

const pages = { '/': HomePage, '/chat': ChatPage, '/questions': QuestionsPage, '/activities': ActivitiesPage, '/activities/matching': MatchingPage, '/memories': MemoriesPage, '/family': FamilyPage }

export default function App() {
  const [path, setPath] = useState(() => window.location.hash.slice(1) || '/')
  useEffect(() => {
    const updatePath = () => { setPath(window.location.hash.slice(1) || '/'); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', updatePath)
    return () => window.removeEventListener('hashchange', updatePath)
  }, [])
  const Page = pages[path] || HomePage
  return <><a href="#main-content" className="skip-link" onClick={event => { event.preventDefault(); document.getElementById('main-content').focus() }}>Skip to content</a><Header path={path} /><main id="main-content" className="main-container" tabIndex="-1"><Page /></main><Footer /></>
}
