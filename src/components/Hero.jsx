import { useRef, useState } from "react"

export const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(1)
  const [hasClicked, setHasClicked] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [loadedVideos, setLoadedVideos] = useState(0)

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

  return (
    <section className="relative h-dvh w-screen overflow-x-hidden">
      <div id="video-frame" claasName="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75">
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
          />
        </div>
      </div>
    </section>
  )
}
