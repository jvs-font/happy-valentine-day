import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const quotes = [
  'I found my home in you.',
  'Forever feels short with you.',
  'Loving you is effortless.',
]

const timeline = [
  {
    title: 'The day we met',
    body: 'A normal day that quietly became my favourite plot twist.',
  },
  {
    title: 'The first conversation',
    body: 'Somehow, talking to you felt like remembering a language I was always meant to speak.',
  },
  {
    title: 'The first smile',
    body: 'The way your eyes softened and your smile took over your whole face—I still see it in my head.',
  },
  {
    title: 'The first memory',
    body: 'A small moment, a shared joke, a look across the room—and suddenly, everything was different.',
  },
  {
    title: 'Today & forever',
    body: 'Right now, reading this. And every ordinary day we turn into something soft and beautiful together.',
  },
]

export default function Home() {
  const [quoteIndex, setQuoteIndex] = useState(0)

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % quotes.length)
  }

  return (
    <>
      <header className="hero hero-full">
        <div className="hero-bg-layer">
          <div className="hero-orbit hero-orbit--one" />
          <div className="hero-orbit hero-orbit--two" />
          <div className="hero-particles">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className={`particle particle-${i + 1}`} />
            ))}
          </div>
        </div>

        <div className="hero-text">
          <p className="hero-eyebrow">Only for one person. Only for you.</p>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 26, filter: 'blur(16px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.span
              className="hero-title-main"
              animate={{ scale: [1, 1.02, 1], opacity: [1, 0.96, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              Every love story is beautiful,
              <br />
              but ours is my favourite.
            </motion.span>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            I made this just to remind you how deeply you are loved. Not for the
            world, not for anyone else—just for you.
          </motion.p>

          <motion.div
            className="hero-highlights"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
            }}
          >
            {['Luxury of quiet moments', 'Cinematic little memories', 'Forever is ours'].map(
              (text) => (
                <motion.div
                  key={text}
                  className="chip"
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    show: { opacity: 1, y: 0 },
                  }}
                  whileHover={{ y: -3 }}
                >
                  {text}
                </motion.div>
              ),
            )}
          </motion.div>

          <motion.button
            type="button"
            className="primary-button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            onClick={() => {
              const el = document.getElementById('our-story')
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}
          >
            Our story 💖
          </motion.button>
        </div>
      </header>

      <main>
        <section className="section love-letter">
          <div className="love-card">
            <p>
              You are my calm in chaos,
              <br />
              my smile in silence,
              <br />
              my forever in every lifetime.
            </p>
            <p className="love-note">
              I don&apos;t say it in a million paragraphs every day, but I feel it in
              every small moment with you.
            </p>
          </div>
        </section>

        <section className="section story-section" id="our-story">
          <div className="section-header">
            <h2>Our story, in little scenes</h2>
            <p className="section-intro">
              Not a movie. Not a fairytale. Just us—soft, real, imperfect, and
              somehow still my favourite thing in the world.
            </p>
          </div>

          <div className="timeline">
            <div className="timeline-line" />
            <div className="timeline-items">
              {timeline.map((item, index) => (
                <motion.article
                  key={item.title}
                  className="timeline-item"
                  initial={{ opacity: 0, y: 28, x: index % 2 === 0 ? -10 : 10 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="timeline-dot" />
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section quotes-section">
          <h2>Little lines that feel like us</h2>
          <div className="quotes-shell">
            <div className="quotes-slider">
              <AnimatePresence mode="wait">
                <motion.p
                  key={quoteIndex}
                  className="quote-line"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  “{quotes[quoteIndex]}”
                </motion.p>
              </AnimatePresence>
            </div>
            <button
              type="button"
              className="secondary-button"
              onClick={handleNextQuote}
            >
              Next
            </button>
          </div>
        </section>

        <section className="section promise-section">
          <h2>A promise, not just words</h2>
          <p className="section-intro">
            I promise to be gentle with your heart, honest with my own, and to
            keep choosing you in the quiet, ordinary days—not just on the pretty
            ones.
          </p>
          <ul className="promise-list">
            <li>
              I will stay when things are confusing, and learn how to love you
              better instead of walking away.
            </li>
            <li>
              I will celebrate your softness, your strength, and every version of
              you that&apos;s still growing.
            </li>
            <li>
              I will build a life where you feel safe being exactly who you are,
              without shrinking or pretending.
            </li>
            <li>
              I will keep seeing you the way I do right now—with gratitude,
              softness, and so much love.
            </li>
          </ul>
        </section>

        <section className="section final-message">
          <h2>Happy Valentine&apos;s Day, my love ❤️</h2>
          <p className="section-intro">
            This little website is temporary. The pages, the code, the animations
            — all of it will fade one day.
            <br />
            But my love for you is permanent. In this lifetime, and every one
            after.
          </p>
        </section>
      </main>
    </>
  )
}

