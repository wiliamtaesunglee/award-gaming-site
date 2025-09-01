import { useRef, useState } from "react"
import { Button } from "./Button"
import { TiLocationArrow } from "react-icons/ti"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"

export const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(1)
  const [hasClicked, setHasClicked] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [loadedVideos, setLoadedVideos] = useState(0)
  const [currentSrc, setCurrentSrc] = useState(`/videos/hero-1.mp4`)

  const totalVideos = 3;
  const nextVdRef = useRef(null)

  const upcomingVideoIndex = (currentIndex % totalVideos) + 1;

  const handleVideoLoad = () => {
    setLoadedVideos(upcomingVideoIndex)
  }

  const handleMiniVdClick = () => {
    setHasClicked(true)
    setCurrentIndex(upcomingVideoIndex)
  }

  const getVideosSrc = (index) => `videos/hero-${index}.mp4`

  const getCurrentVideoSrc = (index) => {
    return new Promise((resolve) => {
      const videoSrc = `/videos/hero-${index}.mp4`
      setTimeout(() => {
        resolve(videoSrc)
      }, 1000);
    })
  }

  getCurrentVideoSrc(currentIndex).then(src => {
    console.log({ src })
    setCurrentSrc(src)
  })

  useGSAP(() => {
    if (hasClicked) {
      const elementId = '#next-video'
      gsap.set(elementId, { visibility: 'visible' })

      gsap.to(elementId, {
        transformOrigin: 'center center',
        scale: 1,
        width: '100%',
        height: '100%',
        duration: 1,
        ease: 'power1.inOut',
        onStart: () => nextVdRef.current.play()
      })

      gsap.from('#current-video', {
        transformOrigin: 'center center',
        scale: 0,
        duration: 1.5,
        ease: 'power1.inOut'
      })
    }
  }, { dependencies: [currentIndex], revertOnUpdate: true })

  return (
    <section className="relative h-dvh w-screen overflow-x-hidden">
      <div id="video-frame" className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75">
        <div>
          <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg">
            <div className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100" onClick={handleMiniVdClick}>
              <video
                ref={nextVdRef}
                src={getVideosSrc(upcomingVideoIndex)}
                loop
                muted
                id="current-video"
                onLoadedData={handleVideoLoad}
                className="size-64 origin-center scale-150 object-cover object-center"
              />
            </div>
          </div>

          <video
            ref={nextVdRef}
            src={getVideosSrc(currentIndex)}
            loop
            muted
            id="next-video"
            className="absolute-center invisible absolute z-20 size-64 object-cover object-center"
          />

          <video
            src={getVideosSrc(currentIndex === totalVideos - 1 ? 1 : currentIndex)}
            autoPlay
            loop
            muted
            className="absolute left-0 top-0 size-full object-cover object-center"
            onLoadedData={handleVideoLoad}
          />
        </div>

        <h1 className="special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75">
          G<b>a</b>ming
        </h1>

        <div className="absolute left-0 top-0 z-40 size-full">
          <div className="mt-24 px-5 sm:px-10">
            <h1 className="special-font hero-heading text-blue-100">redefi<b>n</b>e</h1>

            <p className="mb-5 max-w-64 font-robert-regular text-blue-100">
              Enter the Metagame Layer <br /> Unleash the Play Economy
            </p>

            <Button
              id="watch-trailer"
              title="Watch Trailer"
              leftIcon={<TiLocationArrow />}
              containerClass="bg-yellow-300 flex-center gap-1"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
