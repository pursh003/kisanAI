import { useEffect, useMemo, useState } from 'react'

/*
  Dependency-free 3D carousel with image preloading.
  Usage:
  <ThreeDCarousel images={["/img1.jpg", "/img2.jpg"]} height={220} interval={3500} />
*/
export default function ThreeDCarousel({ images = [], height = 220, interval = 3500 }) {
  const [index, setIndex] = useState(0)
  const safeImages = useMemo(
    () =>
      images && images.length
        ? images
        : [
            'https://images.pexels.com/photos/187037/pexels-photo-187037.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop',
            'https://images.pexels.com/photos/175389/pexels-photo-175389.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop',
            'https://images.pexels.com/photos/246289/pexels-photo-246289.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop',
          ]
    [images]
  )

  // Track which URLs are loaded successfully
  const [loaded, setLoaded] = useState({})
  useEffect(() => {
    let alive = true
    const next = {}

    const loadOne = (src) =>
      new Promise((resolve) => {
        const img = new Image()
        img.referrerPolicy = 'no-referrer'
        img.crossOrigin = 'anonymous'
        img.onload = () => resolve({ src, ok: true })
        img.onerror = () => resolve({ src, ok: false })
        img.src = src
      })

    Promise.all(safeImages.map(loadOne)).then((results) => {
      if (!alive) return
      results.forEach(({ src, ok }) => {
        next[src] = ok
      })
      setLoaded(next)
    })

    return () => {
      alive = false
    }
  }, [safeImages])

  const count = safeImages.length
  const nextSlide = () => setIndex((i) => (i + 1) % count)
  const prevSlide = () => setIndex((i) => (i - 1 + count) % count)

  useEffect(() => {
    const id = setInterval(nextSlide, Math.max(1500, interval))
    return () => clearInterval(id)
  }, [interval, count])

  const containerStyle = {
    position: 'relative',
    perspective: 1000,
    height,
    marginBottom: 16,
  }

  const stageStyle = {
    position: 'relative',
    width: '100%',
    height: '100%',
    transformStyle: 'preserve-3d',
  }

  const cardBase = {
    position: 'absolute',
    top: 0,
    left: '50%',
    width: '60%',
    height: '100%',
    transformOrigin: 'center',
    borderRadius: 14,
    overflow: 'hidden',
    boxShadow: '0 20px 40px rgba(0,0,0,0.35)',
    border: '1px solid rgba(255,255,255,0.08)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(255,255,255,0.04)',
  }

  const buttonStyle = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 5,
    border: 0,
    cursor: 'pointer',
    padding: '10px 14px',
    borderRadius: 12,
    color: '#0b1220',
    background: 'linear-gradient(180deg, var(--accent-3), var(--accent))',
    boxShadow: '0 8px 0 #0b6b3a, 0 12px 20px var(--shadow)',
  }

  // Coverflow-like layout
  const getTransform = (i) => {
    const diff = (i - index + count) % count
    if (diff === 0) return 'translateX(-50%) translateZ(120px)'
    if (diff === 1) return 'translateX(calc(-50% + 34%)) rotateY(-28deg) translateZ(0)'
    if (diff === 2) return 'translateX(calc(-50% + 60%)) rotateY(-45deg) translateZ(-140px)'
    if (diff === count - 1) return 'translateX(calc(-50% - 34%)) rotateY(28deg) translateZ(0)'
    if (diff === count - 2) return 'translateX(calc(-50% - 60%)) rotateY(45deg) translateZ(-140px)'
    return 'translateX(-50%) translateZ(-260px) scale(0.85)'
  }

  const getOpacity = (i) => {
    const diff = Math.min(
      Math.abs((i - index + count) % count),
      Math.abs((index - i + count) % count)
    )
    return diff <= 2 ? 1 : 0
  }

  const handleImgError = (e) => {
    const el = e.currentTarget
    if (el.dataset.fallbackApplied) return
    el.dataset.fallbackApplied = '1'
    el.src =
      'https://images.pexels.com/photos/187037/pexels-photo-187037.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop'
  }

  return (
    <div className="card-3d" style={{ padding: 12 }}>
      <div style={containerStyle}>
        <button aria-label="Previous" onClick={prevSlide} style={{ ...buttonStyle, left: 10 }}>
          ‹
        </button>
        <button aria-label="Next" onClick={nextSlide} style={{ ...buttonStyle, right: 10 }}>
          ›
        </button>
        <div style={stageStyle}>
          {safeImages.map((src, i) => (
            <div
              key={i}
              style={{
                ...cardBase,
                transform: getTransform(i),
                opacity: getOpacity(i),
                transition: 'transform 500ms ease, opacity 400ms ease',
              }}
            >
              {loaded[src] ? (
                <img
                  src={src}
                  alt={`slide-${i}`}
                  referrerPolicy="no-referrer"
                  crossOrigin="anonymous"
                  onError={handleImgError}
                  loading="eager"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    background:
                      'linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}