import React from 'react'
import Layout from '../Layouts/Layout'
import { Link } from '@inertiajs/react'
import { ExternalLink, Calendar, ArrowLeft, ArrowRight, Tag, Clock, Users } from 'lucide-react'

export default function PortfolioDetail({ portfolio, relatedPortfolios }) {
    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    return (
        <Layout>
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20">
                <div className="container-custom">
                    <div className="max-w-6xl mx-auto">
                        <div className="flex items-center mb-6">
                            <Link
                                href="/portfolio"
                                className="flex items-center text-gray-600 hover:text-green-600 transition-colors duration-200 mr-6"
                            >
                                <ArrowLeft className="w-5 h-5 mr-2" />
                                Back to Portfolio
                            </Link>
                            <span className="px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                                {portfolio.category || 'Web Development'}
                            </span>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                                    {portfolio.title}
                                </h1>
                                <p className="text-xl text-gray-600 leading-relaxed mb-8">
                                    {portfolio.description}
                                </p>
                                <div className="flex flex-wrap gap-4 mb-8">
                                    <div className="flex items-center text-gray-600">
                                        <Calendar className="w-5 h-5 mr-2" />
                                        <span>{formatDate(portfolio.project_date)}</span>
                                    </div>
                                    <div className="flex items-center text-gray-600">
                                        <Users className="w-5 h-5 mr-2" />
                                        <span>Client: {portfolio.client_name}</span>
                                    </div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <a
                                        href={portfolio.project_url || '#'}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-700 transition-colors duration-200 text-center flex items-center justify-center"
                                    >
                                        View Project
                                        <ExternalLink className="ml-2 h-5 w-5" />
                                    </a>
                                    <Link
                                        href="/contact"
                                        className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-full font-semibold hover:bg-green-600 hover:text-white transition-colors duration-200 text-center"
                                    >
                                        Start Similar Project
                                    </Link>
                                </div>
                            </div>
                            <div className="aspect-w-16 aspect-h-9">
                                <img 
                                    src={portfolio.image || '/assets/images/portfolio-placeholder.jpg'} 
                                    alt={portfolio.title}
                                    className="w-full h-96 object-cover rounded-2xl shadow-lg"
                                    onError={(e) => {
                                        e.target.src = '/assets/images/portfolio-placeholder.jpg'
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Project Details */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                            {/* Main Content */}
                            <div className="lg:col-span-2">
                                <h2 className="text-3xl font-bold text-gray-900 mb-8">
                                    Project Overview
                                </h2>
                                <div className="prose prose-lg max-w-none">
                                    <div dangerouslySetInnerHTML={{ __html: portfolio.content }} />
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-8">
                                {/* Project Info */}
                                <div className="bg-gray-50 rounded-2xl p-6">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                        Project Details
                                    </h3>
                                    <div className="space-y-4">
                                        <div>
                                            <span className="text-gray-600">Client:</span>
                                            <span className="ml-2 font-medium text-gray-900">{portfolio.client_name}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-600">Date:</span>
                                            <span className="ml-2 font-medium text-gray-900">{formatDate(portfolio.project_date)}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-600">Category:</span>
                                            <span className="ml-2 font-medium text-gray-900">{portfolio.category || 'Web Development'}</span>
                                        </div>
                                        {portfolio.duration && (
                                            <div>
                                                <span className="text-gray-600">Duration:</span>
                                                <span className="ml-2 font-medium text-gray-900">{portfolio.duration}</span>
                                            </div>
                                        )}
                                        {portfolio.team_size && (
                                            <div>
                                                <span className="text-gray-600">Team Size:</span>
                                                <span className="ml-2 font-medium text-gray-900">{portfolio.team_size}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Technologies */}
                                {portfolio.technologies && portfolio.technologies.length > 0 && (
                                    <div className="bg-gray-50 rounded-2xl p-6">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                            Technologies Used
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {portfolio.technologies.map((tech, index) => (
                                                <span 
                                                    key={index}
                                                    className="px-3 py-1 bg-white text-gray-700 rounded-full text-sm font-medium"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Tags */}
                                {portfolio.tags && portfolio.tags.length > 0 && (
                                    <div className="bg-gray-50 rounded-2xl p-6">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                            Tags
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {portfolio.tags.map((tag, index) => (
                                                <span 
                                                    key={index}
                                                    className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                                                >
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Project Gallery */}
            {portfolio.images && portfolio.images.length > 0 && (
                <section className="py-20 bg-gray-50">
                    <div className="container-custom">
                        <div className="max-w-6xl mx-auto">
                            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                                Project Gallery
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {portfolio.images.map((image, index) => (
                                    <div key={index} className="aspect-w-16 aspect-h-9">
                                        <img 
                                            src={image} 
                                            alt={`${portfolio.title} - Image ${index + 1}`}
                                            className="w-full h-64 object-cover rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Project Results */}
            {portfolio.results && portfolio.results.length > 0 && (
                <section className="py-20 bg-white">
                    <div className="container-custom">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                                Project Results
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                {portfolio.results.map((result, index) => (
                                    <div key={index} className="text-center">
                                        <div className="text-4xl font-bold text-green-600 mb-2">
                                            {result.value}
                                        </div>
                                        <div className="text-gray-600 font-medium">
                                            {result.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Related Projects */}
            {relatedPortfolios && relatedPortfolios.length > 0 && (
                <section className="py-20 bg-gray-50">
                    <div className="container-custom">
                        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                            Related Projects
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {relatedPortfolios.map((relatedPortfolio) => (
                                <div key={relatedPortfolio.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                                    <div className="aspect-w-16 aspect-h-9">
                                        <img 
                                            src={relatedPortfolio.image || '/assets/images/portfolio-placeholder.jpg'} 
                                            alt={relatedPortfolio.title}
                                            className="w-full h-48 object-cover"
                                            onError={(e) => {
                                                e.target.src = '/assets/images/portfolio-placeholder.jpg'
                                            }}
                                        />
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                                                {relatedPortfolio.category || 'Web Development'}
                                            </span>
                                            <div className="flex items-center text-gray-500 text-sm">
                                                <Calendar className="w-4 h-4 mr-1" />
                                                {formatDate(relatedPortfolio.project_date)}
                                            </div>
                                        </div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                                            {relatedPortfolio.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4 line-clamp-3">
                                            {relatedPortfolio.description}
                                        </p>
                                        <Link
                                            href={`/portfolio/${relatedPortfolio.slug}`}
                                            className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors duration-200"
                                        >
                                            View Project
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA Section */}
            <section className="py-20 bg-green-600">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-white mb-6">
                            Ready to Start Your Project?
                        </h2>
                        <p className="text-xl text-green-100 mb-8">
                            Let's create something amazing together. Get in touch to discuss your project requirements.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/contact"
                                className="bg-white text-green-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-200"
                            >
                                Start Your Project
                            </Link>
                            <Link
                                href="/portfolio"
                                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-green-600 transition-colors duration-200"
                            >
                                View More Projects
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
