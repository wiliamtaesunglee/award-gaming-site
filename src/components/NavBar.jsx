import { useEffect, useRef, useState } from "react"
import { Button } from "./Button"
import { TiLocationArrow } from "react-icons/ti"
import { useWindowScroll } from "react-use"
import gsap from "gsap"
import clsx from "clsx"

const navItems = ["Nexus", "Vault", "Prologue", "About", "Contact"];

export const NavBar = () => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false)
  const [isIndicatorActive, setIsIndicatorActive] = useState(false)

  const ref = useRef(null)
  const audioRef = useRef(null)

  const { y: currentScrollY } = useWindowScroll()
  const [isNavVisible, setIsNavVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  const toggleAudioIndicator = () => {
    setIsAudioPlaying(prev => !prev)
    setIsIndicatorActive(prev => !prev)
  }

  useEffect(() => {
    if (isAudioPlaying) {
      audioRef.current.play()
    } else {
      audioRef.current.pause()
    }
  }, [isAudioPlaying])

  useEffect(() => {
    if (currentScrollY === 0) {
      setIsNavVisible(true)
      ref.current.classList.remove('floating-nav')
    } else if (currentScrollY > lastScrollY) {
      setIsNavVisible(false)
      ref.current.classList.add('floating-nav')
    } else if (currentScrollY < lastScrollY) {
      setIsNavVisible(true)
      ref.current.classList.add('floating-nav')
    }

    setLastScrollY(currentScrollY)
  }, [currentScrollY, lastScrollY])


  useEffect(() => {
    gsap.to(ref.current, {
      y: isNavVisible ? 0 : -100,
      opacity: isNavVisible ? 1 : 0,
      duration: .2
    })
  }, [isNavVisible])


  return (
    <header ref={ref} className="fixed inset-x-0 top-4 z-50 h-16 border-none transition-all duration-700">
      <nav className="absolute top-1/2 w-full -translate-y-1/2">
        <div className="flex size-full items-center justify-between p-4">
          <div className="flex items-center gap-7">
            <img src="/img/logo.png" alt="logo" className="w-10" />

            <Button
              id="product-button"
              title="Products"
              rightIcon={<TiLocationArrow />}
              containerClass="bg-blue-50 md:flex hidden items-center justify-center gap-1"
            />
          </div>

          <div className="flex h-full items-center">
            <div className="hidden md:block">
              {navItems.map((item) => {
                return <a className="nav-hover-btn" key={item} href={`#${item.toLowerCase()}`}>{item}</a>
              })}
            </div>

            <button onClick={toggleAudioIndicator} className="ml-10 flex items-center space-x-0.5">
              <audio ref={audioRef} className="hidden" src="/audio/loop.mp3" loop />
              {[1, 2, 3, 4].map((bar) => {
                return <div key={bar} className={clsx("indicator-line", { active: isIndicatorActive })} style={{ animationDelay: `${bar * .1}s` }}></div>
              })}
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}
