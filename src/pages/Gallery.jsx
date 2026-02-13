import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'

function buildDefaultPhotos() {
  const captions = [
    'My favourite smile',
    'Forever kind of love',
    'The way you look at me',
    'Us, always',
    'Your laugh, my favourite sound',
    'Soft moments, loud feelings',
    'A small forever in one frame',
  ]

  return Array.from({ length: 6 }).map((_, i) => ({
    id: i + 1,
    src: `/photos/${i + 1}.jpg`,
    alt: `Us ${i + 1}`,
    caption: captions[i] ?? `Memory ${i + 1}`,
  }))
}

export default function Gallery() {
  const photos = useMemo(() => buildDefaultPhotos(), [])
  const [active, setActive] = useState(null)
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const orbitY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const orbitX = useTransform(scrollYProgress, [0, 1], [0, 40])

  return (
    <main ref={containerRef} className="gallery-page">
      <section className="section gallery-hero">
        <div className="gallery-hero-copy">
          <p className="hero-eyebrow">Our moments</p>
          <h2>Our moments, frozen in time</h2>
          <p className="section-intro">
            The blurry selfies, the quiet corners, the accidental masterpieces —
            all the little frames where it&apos;s just you and me.
          </p>
        </div>

        <div className="gallery-hero-orbits">
          <motion.div
            className="gallery-orbit gallery-orbit--one"
            style={{ y: orbitY, x: orbitX }}
          />
          <motion.div
            className="gallery-orbit gallery-orbit--two"
            style={{ y: orbitY, x: orbitX }}
          />
        </div>
      </section>

      <section className="section">
        <div className="gallery-grid gallery-page-grid">
          {photos.map((p, index) => (
            <motion.button
              key={p.id}
              type="button"
              className="gallery-card gallery-button"
              onClick={() => setActive(p)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.35 }}
            >
              <div className="photo-frame">
                <img
                  className="photo-img"
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  onError={(e) => {
                    // fallback to placeholder if file not present
                    e.currentTarget.style.display = 'none'
                    e.currentTarget
                      .closest('.photo-frame')
                      ?.classList.add('photo-missing')
                  }}
                />
                <div className="photo-placeholder">
                  <span>Photo {p.id}</span>
                  <span className="photo-note">Add: public/photos/{p.id}.jpg</span>
                </div>
                <div className="photo-caption-overlay">
                  <span>{p.caption}</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {active && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="lightbox-card"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img className="lightbox-img" src={active.src} alt={active.alt} />
              <div className="lightbox-meta">
                <div className="lightbox-title">{active.caption}</div>
                <button
                  type="button"
                  className="lightbox-close"
                  onClick={() => setActive(null)}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

