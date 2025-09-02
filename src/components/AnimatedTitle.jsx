import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { useEffect, useRef } from "react"

export const AnimatedTitle = ({ title, containerClass }) => {
  const contRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const titleAnimation = gsap.timeline({
        scrollTrigger: {
          trigger: contRef.current,
          start: '100 bottom',
          end: 'center bottom',
          toggleActions: 'play none none revere'
        }
      })

      titleAnimation.to(`.animated-word`, {
        opacity: 1,
        transform: 'translate3d(0,0,0) rotateY(0deg) rotateX(0deg)',
        ease: 'power2.inOut',
        stagger: 0.02,
      })

      return () => ctx.revert()
    }, contRef)
  }, [])
  return (
    <div ref={contRef} className={`animated-title ${containerClass}`}>
      {title
        .split('<br />')
        .map(line =>
          <p key={line} className="flex-center max-w-full flex-wrap gap-2 px-10 md:gap-3">{line
            .split(' ')
            .map(el => <span className="animated-word" dangerouslySetInnerHTML={{ __html: el }} />)
          }
          </p>
        )
      }
    </div>
  )
}
