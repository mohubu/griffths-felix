import { useEffect, useRef } from 'react'

interface Logo {
  src: string
  alt: string
  width: number
  height: number
}

const logos: Logo[] = [
  {
    src: '/Bocra.png',
    alt: 'BOCRA',
    width: 300,
    height: 120,
  },
  {
    src: '/Bofinet.png',
    alt: 'Bofinet',
    width: 300,
    height: 120,
  },
  {
    src: '/Giga.png',
    alt: 'Giga',
    width: 300,
    height: 120,
  },
  {
    src: '/Uasf.png',
    alt: 'UASF',
    width: 300,
    height: 120,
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
        className="h-32 flex items-center overflow-hidden"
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
            <div className="relative" style={{ width: '300px', height: '120px' }}>
              <img
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="w-full h-full object-contain"
                style={{ opacity: 0.7 }}
                loading="lazy"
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
