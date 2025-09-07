import React from 'react'
import Layout from '../Layouts/Layout'
import { Link } from '@inertiajs/react'
import { ArrowRight, CheckCircle, Clock, Users, Award, Cog, TrendingUp, Fingerprint, Lightbulb } from 'lucide-react'

export default function ServiceDetail({ service, relatedServices }) {
    const serviceIcons = {
        'odoo-erp': Cog,
        'digital-marketing': TrendingUp,
        'biometric-devices': Fingerprint,
        'it-consulting': Lightbulb
    }

    const IconComponent = serviceIcons[service.slug] || Lightbulb

    const process = [
        {
            step: '01',
            title: 'Discovery & Analysis',
            description: 'We analyze your business requirements and current systems to understand your needs.'
        },
        {
            step: '02',
            title: 'Solution Design',
            description: 'Our experts design a tailored solution that fits your specific business processes.'
        },
        {
            step: '03',
            title: 'Implementation',
            description: 'We implement the solution with minimal disruption to your daily operations.'
        },
        {
            step: '04',
            title: 'Training & Support',
            description: 'We provide comprehensive training and ongoing support to ensure success.'
        }
    ]

    return (
        <Layout>
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <div className="flex items-center mb-6">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-2xl mr-6">
                                <IconComponent className="w-8 h-8 text-green-600" />
                            </div>
                            <div>
                                <span className="px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                                    {service.category || 'Technology'}
                                </span>
                            </div>
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                            {service.title}
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed mb-8">
                            {service.short_description || service.description}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href="/contact"
                                className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-700 transition-colors duration-200 text-center"
                            >
                                Get Started
                            </Link>
                            <Link
                                href="/services"
                                className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-full font-semibold hover:bg-green-600 hover:text-white transition-colors duration-200 text-center"
                            >
                                View All Services
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Service Details */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <div className="prose prose-lg max-w-none">
                            <div dangerouslySetInnerHTML={{ __html: service.content }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            {service.features && service.features.length > 0 && (
                <section className="py-20 bg-gray-50">
                    <div className="container-custom">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                                Key Features
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {service.features.map((feature, index) => (
                                    <div key={index} className="flex items-start">
                                        <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                                        <span className="text-gray-700 font-medium">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Process */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                            Our Process
                        </h2>
                        <div className="space-y-8">
                            {process.map((item, index) => (
                                <div key={index} className="flex items-start">
                                    <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-6">
                                        <span className="text-green-600 font-bold">{item.step}</span>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                                        <p className="text-gray-600">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-20 bg-green-600">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                            <div>
                                <div className="text-4xl font-bold text-white mb-2">50+</div>
                                <div className="text-green-100">Projects Completed</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-white mb-2">99%</div>
                                <div className="text-green-100">Client Satisfaction</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-white mb-2">24/7</div>
                                <div className="text-green-100">Support Available</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Services */}
            {relatedServices && relatedServices.length > 0 && (
                <section className="py-20 bg-gray-50">
                    <div className="container-custom">
                        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                            Related Services
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {relatedServices.map((relatedService) => {
                                const RelatedIconComponent = serviceIcons[relatedService.slug] || Lightbulb
                                return (
                                    <div key={relatedService.id} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                                        <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl mb-4">
                                            <RelatedIconComponent className="w-6 h-6 text-green-600" />
                                        </div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                            {relatedService.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4">
                                            {relatedService.short_description || relatedService.description}
                                        </p>
                                        <Link
                                            href={`/services/${relatedService.slug}`}
                                            className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors duration-200"
                                        >
                                            Learn More
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA Section */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">
                            Ready to Get Started?
                        </h2>
                        <p className="text-xl text-gray-600 mb-8">
                            Let's discuss your project and find the perfect solution for your business needs
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/contact"
                                className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-700 transition-colors duration-200"
                            >
                                Start Your Project
                            </Link>
                            <Link
                                href="/portfolio"
                                className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-full font-semibold hover:bg-green-600 hover:text-white transition-colors duration-200"
                            >
                                View Our Work
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
