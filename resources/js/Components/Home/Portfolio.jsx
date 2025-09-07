import React, { useEffect, useRef } from 'react'
import { Link } from '@inertiajs/react'
import { ExternalLink, Calendar } from 'lucide-react'

export default function Portfolio({ portfolios }) {
    const scrollContainerRef = useRef(null)

    useEffect(() => {
        const scrollContainer = scrollContainerRef.current
        if (!scrollContainer) return

        let animationId
        let scrollPosition = 0
        const scrollSpeed = 0.5 // pixels per frame

        const scroll = () => {
            scrollPosition += scrollSpeed
            scrollContainer.scrollLeft = scrollPosition

            // Reset scroll position when reaching the end
            if (scrollPosition >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
                scrollPosition = 0
            }

            animationId = requestAnimationFrame(scroll)
        }

        // Start scrolling
        animationId = requestAnimationFrame(scroll)

        // Pause on hover
        const handleMouseEnter = () => {
            cancelAnimationFrame(animationId)
        }

        const handleMouseLeave = () => {
            animationId = requestAnimationFrame(scroll)
        }

        scrollContainer.addEventListener('mouseenter', handleMouseEnter)
        scrollContainer.addEventListener('mouseleave', handleMouseLeave)

        return () => {
            cancelAnimationFrame(animationId)
            scrollContainer.removeEventListener('mouseenter', handleMouseEnter)
            scrollContainer.removeEventListener('mouseleave', handleMouseLeave)
        }
    }, [])

    return (
        <section id="portfolio" className="section-padding bg-gray-50">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                        Our Success Stories
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Transforming businesses through technology
                    </p>
                </div>

                {/* Auto-scrolling horizontal row */}
                <div className="relative">
                    <div 
                        ref={scrollContainerRef}
                        className="flex gap-6 overflow-x-hidden scrollbar-hide"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {/* Duplicate items for seamless loop */}
                        {[...portfolios, ...portfolios]?.map((portfolio, index) => (
                            <div key={`${portfolio.id}-${index}`} className="flex-shrink-0 w-80 group">
                                <div className="bg-white rounded-2xl overflow-hidden shadow-custom hover:shadow-xl transition-all duration-300 h-full">
                                    <div className="aspect-w-16 aspect-h-9 bg-gray-200">
                                        <img
                                            src={portfolio.image || portfolio.images?.[0] || '/assets/images/2.jpg'}
                                            alt={portfolio.title}
                                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                            onError={(e) => {
                                                e.target.src = '/assets/images/2.jpg'
                                            }}
                                        />
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-sm text-gray-500 flex items-center">
                                                <Calendar className="w-4 h-4 mr-1" />
                                                {new Date(portfolio.project_date).toLocaleDateString()}
                                            </span>
                                            {portfolio.client_name && (
                                                <span className="text-sm font-medium text-green-600">
                                                    {portfolio.client_name}
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                                            {portfolio.title}
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3">
                                            {portfolio.description}
                                        </p>
                                        {portfolio.technologies && (
                                            <div className="flex flex-wrap gap-2 mb-4">
                                                {portfolio.technologies.slice(0, 3).map((tech, techIndex) => (
                                                    <span
                                                        key={techIndex}
                                                        className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                        <Link
                                            href={`/portfolio/${portfolio.slug}`}
                                            className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors duration-200"
                                        >
                                            View Project
                                            <ExternalLink className="ml-2 h-4 w-4" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="text-center mt-12">
                    <Link
                        href="/portfolio"
                        className="btn-primary"
                    >
                        View All Projects
                    </Link>
                </div>
            </div>
        </section>
    )
}
