import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Slideshow({ slides }) {
    const [currentSlide, setCurrentSlide] = useState(0)
    const [isPlaying, setIsPlaying] = useState(true)
    const [imageErrors, setImageErrors] = useState({})

    useEffect(() => {
        if (!isPlaying || !slides || slides.length <= 1) return

        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length)
        }, 10000) // Change slide every 10 seconds

        return () => clearInterval(interval)
    }, [isPlaying, slides])

    const goToSlide = (index) => {
        setCurrentSlide(index)
    }

    const goToPrevious = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    }

    const goToNext = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length)
    }

    const handleMouseEnter = () => {
        setIsPlaying(false)
    }

    const handleMouseLeave = () => {
        setIsPlaying(true)
    }

    const handleImageError = (slideId) => {
        setImageErrors(prev => ({
            ...prev,
            [slideId]: true
        }))
    }

    const getImageUrl = (slide) => {
        if (!slide.image) return '/images/placeholder-slide.jpg'
        if (slide.image.startsWith('http')) return slide.image
        return `/storage/${slide.image}`
    }

    if (!slides || slides.length === 0) {
        return (
            <section className="relative w-full h-screen overflow-hidden bg-gray-900">
                <div className="flex items-center justify-center h-full">
                    <div className="text-center text-white">
                        <h2 className="text-2xl font-bold mb-4">No slides available</h2>
                        <p className="text-gray-300">Please add some slides to display here.</p>
                    </div>
                </div>
            </section>
        )
    }

    return (
        <section 
            className="relative w-full h-[calc(83vh)] overflow-hidden"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Slides Container */}
            <div className="relative h-full w-full">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`absolute inset-0 transition-opacity duration-1000 ${
                            index === currentSlide ? 'opacity-100' : 'opacity-0'
                        }`}
                    >
                        {/* Hidden image for error detection */}
                        <img
                            src={getImageUrl(slide)}
                            alt=""
                            className="hidden"
                            onError={() => handleImageError(slide.id)}
                        />
                        
                        {/* Background Image - Full Screen */}
                        <div
                            className="absolute inset-0 w-full h-full"
                            style={{ 
                                backgroundImage: `url(${getImageUrl(slide)})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center center',
                                backgroundRepeat: 'no-repeat'
                            }}
                        >
                            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                            {/* Fallback for broken images */}
                            {imageErrors[slide.id] && (
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                                    <div className="text-center text-white">
                                        <div className="text-6xl mb-4">📷</div>
                                        <p className="text-xl">Image not available</p>
                                    </div>
                                </div>
                            )}
                        </div>

                    </div>
                            ))}
                        </div>

            {/* Navigation Controls - Only show if more than 1 slide */}
            {slides && slides.length > 1 && (
                <>
                    {/* Previous Button */}
                    <button
                        onClick={goToPrevious}
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-3 rounded-full transition-all duration-300 group"
                        aria-label="Previous slide"
                    >
                        <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    </button>

                    {/* Next Button */}
                    <button
                        onClick={goToNext}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-3 rounded-full transition-all duration-300 group"
                        aria-label="Next slide"
                    >
                        <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    </button>


                    {/* Dots Indicator */}
                    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-all duration-300 ${
                                    index === currentSlide
                                        ? 'bg-white scale-125'
                                        : 'bg-white bg-opacity-50 hover:bg-opacity-75 hover:scale-110'
                                }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>

                </>
            )}
        </section>
    )
}
