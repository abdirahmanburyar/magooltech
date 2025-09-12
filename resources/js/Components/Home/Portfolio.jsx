import React from 'react'
import { Link } from '@inertiajs/react'
import { ExternalLink, Calendar, Users, TrendingUp, Award, ArrowRight } from 'lucide-react'
import { marked } from 'marked'

export default function Portfolio({ portfolios }) {
    // If no portfolios, show a placeholder or return null
    if (!portfolios || portfolios.length === 0) {
        return (
            <section id="portfolio" className="section-padding bg-white">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                            Our Success Stories
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Transforming businesses through innovative technology solutions
                        </p>
                    </div>
                    <div className="text-center py-16">
                        <div className="text-6xl mb-4">🚀</div>
                        <h3 className="text-2xl font-semibold text-gray-700 mb-4">Coming Soon</h3>
                        <p className="text-gray-600 max-w-md mx-auto">
                            We're working on showcasing our amazing projects and success stories. Check back soon!
                        </p>
                    </div>
                </div>
            </section>
        )
    }

    return (
        <section id="portfolio" className="section-padding bg-white">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                        Our Success Stories
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Transforming businesses through innovative technology solutions
                    </p>
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
                    <div className="text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-2xl mb-4">
                            <Award className="w-8 h-8 text-green-600" />
                        </div>
                        <div className="text-3xl font-bold text-gray-900 mb-2">500+</div>
                        <div className="text-gray-600">Projects Completed</div>
                    </div>
                    <div className="text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-4">
                            <Users className="w-8 h-8 text-blue-600" />
                        </div>
                        <div className="text-3xl font-bold text-gray-900 mb-2">200+</div>
                        <div className="text-gray-600">Happy Clients</div>
                    </div>
                    <div className="text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-2xl mb-4">
                            <TrendingUp className="w-8 h-8 text-purple-600" />
                        </div>
                        <div className="text-3xl font-bold text-gray-900 mb-2">98%</div>
                        <div className="text-gray-600">Success Rate</div>
                    </div>
                    <div className="text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-2xl mb-4">
                            <Calendar className="w-8 h-8 text-orange-600" />
                        </div>
                        <div className="text-3xl font-bold text-gray-900 mb-2">5+</div>
                        <div className="text-gray-600">Years Experience</div>
                    </div>
                </div>

                {/* Featured Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {portfolios.slice(0, 6).map((portfolio) => (
                        <div key={portfolio.id} className="group">
                            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-green-200 h-full flex flex-col">
                                {/* Project Image */}
                                <div className="relative overflow-hidden">
                                    <img
                                        src={portfolio.images?.[0] ? (portfolio.images[0].startsWith('http') ? portfolio.images[0] : `/storage/${portfolio.images[0]}`) : '/assets/images/2.jpg'}
                                        alt={portfolio.title || 'Project'}
                                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                        onError={(e) => {
                                            e.target.src = '/assets/images/2.jpg'
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <Link
                                            href={`/portfolio/${portfolio.slug}`}
                                            className="inline-flex items-center justify-center w-10 h-10 bg-white/90 rounded-full text-green-600 hover:bg-green-600 hover:text-white transition-colors duration-200"
                                        >
                                            <ExternalLink className="w-5 h-5" />
                                        </Link>
                                    </div>
                                </div>

                                {/* Project Content */}
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-sm text-gray-500 flex items-center">
                                            <Calendar className="w-4 h-4 mr-1" />
                                            {portfolio.project_date ? new Date(portfolio.project_date).toLocaleDateString() : 'Recent'}
                                        </span>
                                        {portfolio.client_name && (
                                            <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">
                                                {portfolio.client_name}
                                            </span>
                                        )}
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                                        {portfolio.title || 'Project Title'}
                                    </h3>

                                    <div 
                                        className="text-gray-600 leading-relaxed mb-4 flex-grow line-clamp-3 prose prose-sm max-w-none"
                                        dangerouslySetInnerHTML={{ 
                                            __html: portfolio.content ? marked(portfolio.content) : 'Project content coming soon...' 
                                        }}
                                    />


                                    <div className="mt-auto">
                                        <Link
                                            href={`/portfolio/${portfolio.uuid}`}
                                            className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors duration-200 group/link"
                                        >
                                            View Project
                                            <ArrowRight className="ml-2 h-4 w-4 group-hover/link:translate-x-1 transition-transform duration-200" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Call to Action */}
                <div className="text-center">
                    <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 md:p-12">
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                            Ready to Start Your Success Story?
                        </h3>
                        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                            Join hundreds of satisfied clients who have transformed their businesses with our technology solutions.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/portfolio"
                                className="btn-primary inline-flex items-center justify-center"
                            >
                                View All Projects
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                            <Link
                                href="/contact"
                                className="btn-secondary inline-flex items-center justify-center"
                            >
                                Start Your Project
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
