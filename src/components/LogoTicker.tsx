import { useEffect, useRef } from 'react'

interface Logo {
  src: string
  alt: string
  width: number
  height: number
}

const logos: Logo[] = [
  {
    src: 'https://framerusercontent.com/images/IeGF92xhSckp0YBDCg9AmH9wGc.png',
    alt: 'Company Logo 1',
    width: 435,
    height: 124,
  },
  {
    src: 'https://framerusercontent.com/images/pPMGSy5oLStps40QyvnKsR7yrc.png',
    alt: 'Company Logo 2',
    width: 319,
    height: 97,
  },
  {
    src: 'https://framerusercontent.com/images/sMohRzXlhWApQa5ct5VTTuRZfM.png',
    alt: 'Company Logo 3',
    width: 475,
    height: 121,
  },
  {
    src: 'https://framerusercontent.com/images/7ABai7md9KZKwEPpDqBLKjI8s1c.png',
    alt: 'Company Logo 4',
    width: 401,
    height: 100,
  },
  {
    src: 'https://framerusercontent.com/images/ujcHNhhNuOug9h60lA5h9YyK3IE.png',
    alt: 'Company Logo 5',
    width: 436,
    height: 115,
  },
  {
    src: 'https://framerusercontent.com/images/6jeyowayABjn4vl9a1HBvuzvRck.png',
    alt: 'Company Logo 6',
    width: 451,
    height: 92,
  },
]

export default function LogoTicker() {
  const scrollerRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const scroller = scrollerRef.current
    if (!scroller) return

    const scrollerContent = Array.from(scroller.children)
    
    // Clone items for seamless loop
    scrollerContent.forEach((item) => {
      const clone = item.cloneNode(true) as HTMLElement
      clone.setAttribute('aria-hidden', 'true')
      scroller.appendChild(clone)
    })
  }, [])

  return (
    <div className="w-full flex justify-center">
      <section
        className="h-24 flex items-center overflow-hidden"
        style={{
          maxWidth: '1400px',
          width: '100%',
          maskImage: 'linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 12.5%, rgb(0, 0, 0) 87.5%, rgba(0, 0, 0, 0) 100%)',
          WebkitMaskImage: 'linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 12.5%, rgb(0, 0, 0) 87.5%, rgba(0, 0, 0, 0) 100%)',
        }}
      >
      <ul
        ref={scrollerRef}
        className="flex items-center gap-20 animate-scroll"
        style={{
          width: 'max-content',
          animation: 'scroll 40s linear infinite',
        }}
      >
        {logos.map((logo, index) => (
          <li key={index} className="flex-shrink-0">
            <div className="relative" style={{ width: '150px', height: '60px' }}>
              <img
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="w-full h-full object-contain"
                style={{ opacity: 0.7 }}
              />
            </div>
          </li>
        ))}
      </ul>
      
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
      </section>
    </div>
  )
}
