import { Star, Quote } from 'lucide-react'

export default function Testimonials({ testimonials }) {
    if (!testimonials || testimonials.length === 0) {
        return null
    }

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <Star
                key={i}
                className={`w-5 h-5 ${
                    i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                }`}
            />
        ))
    }

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        What Our Clients Say
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Don't just take our word for it. Here's what our satisfied clients have to say about our services.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial) => (
                        <div
                            key={testimonial.id}
                            className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow duration-300 relative"
                        >
                            {/* Quote Icon */}
                            <div className="absolute top-4 right-4 text-green-600 opacity-20">
                                <Quote className="w-8 h-8" />
                            </div>

                            {/* Rating */}
                            <div className="flex items-center gap-1 mb-4">
                                {renderStars(testimonial.rating)}
                                <span className="text-sm text-gray-500 ml-2">
                                    ({testimonial.rating}/5)
                                </span>
                            </div>

                            {/* Testimonial Content */}
                            <blockquote className="text-gray-700 mb-6 leading-relaxed">
                                "{testimonial.content}"
                            </blockquote>

                            {/* Client Info */}
                            <div className="flex items-center gap-4">
                                <div className="flex-shrink-0">
                                    {testimonial.avatar ? (
                                        <img
                                            src={testimonial.avatar}
                                            alt={testimonial.name}
                                            className="w-12 h-12 rounded-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                                            <span className="text-white font-semibold text-lg">
                                                {testimonial.name.charAt(0).toUpperCase()}
                                            </span>
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-gray-900">
                                        {testimonial.name}
                                    </h4>
                                    {(testimonial.position || testimonial.company) && (
                                        <p className="text-sm text-gray-600">
                                            {testimonial.position && testimonial.company
                                                ? `${testimonial.position} at ${testimonial.company}`
                                                : testimonial.position || testimonial.company
                                            }
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to Action */}
                <div className="text-center mt-12">
                    <p className="text-gray-600 mb-6">
                        Ready to join our satisfied clients?
                    </p>
                    <a
                        href="/contact"
                        className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-300"
                    >
                        Get Started Today
                    </a>
                </div>
            </div>
        </section>
    )
}
