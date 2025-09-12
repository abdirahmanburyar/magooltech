import React from 'react'
import Layout from '../Layouts/Layout'
import { Link } from '@inertiajs/react'
import { ArrowRight, Cog, TrendingUp, Fingerprint, Lightbulb, CheckCircle, Star } from 'lucide-react'

export default function Services({ services }) {
    const serviceIcons = {
        'odoo-erp': Cog,
        'digital-marketing': TrendingUp,
        'biometric-devices': Fingerprint,
        'it-consulting': Lightbulb
    }

    const features = [
        'Custom Implementation',
        '24/7 Technical Support',
        'Training & Documentation',
        'Regular Updates & Maintenance',
        'Scalable Solutions',
        'Data Migration Services'
    ]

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
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                            Our <span className="text-green-600">Services</span>
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed">
                            Comprehensive technology solutions designed to transform your business 
                            and drive sustainable growth in the digital age.
                        </p>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                            What We Offer
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            From ERP implementation to digital marketing, we provide end-to-end technology solutions
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {services?.map((service) => {
                            const IconComponent = serviceIcons[service.slug] || Lightbulb
                            return (
                                <div key={service.id} className="group h-full">
                                    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-green-200 group-hover:bg-green-50 h-full flex flex-col">
                                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl mb-6 group-hover:from-green-500 group-hover:to-green-600 transition-all duration-300 shadow-sm">
                                            <IconComponent className="w-8 h-8 text-green-600 group-hover:text-white transition-colors duration-300" />
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-4 line-clamp-2">
                                            {service.title}
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed mb-6 flex-grow line-clamp-3">
                                            {service.short_description || service.description}
                                        </p>
                                        <div className="space-y-2 mb-6">
                                            {service.features?.slice(0, 3).map((feature, index) => (
                                                <div key={index} className="flex items-center text-sm text-gray-600">
                                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                                                    <span className="line-clamp-1">{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="mt-auto">
                                            <Link
                                                href={`/services/${service.slug}`}
                                                className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors duration-200 group/link"
                                            >
                                                Learn More
                                                <ArrowRight className="ml-2 h-4 w-4 group-hover/link:translate-x-1 transition-transform duration-200" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Why Choose Our Services */}
            <section className="py-20 bg-gray-50">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                                Why Choose Our Services?
                            </h2>
                            <p className="text-xl text-gray-600 mb-8">
                                We don't just provide services; we deliver solutions that transform 
                                your business and drive real results.
                            </p>
                            
                            <div className="space-y-6">
                                {features.map((feature, index) => (
                                    <div key={index} className="flex items-center">
                                        <CheckCircle className="w-6 h-6 text-green-500 mr-4 flex-shrink-0" />
                                        <span className="text-gray-700 font-medium">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl p-8 shadow-lg">
                            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                                Our Process
                            </h3>
                            <div className="space-y-6">
                                {process.map((item, index) => (
                                    <div key={index} className="flex items-start">
                                        <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                                            <span className="text-green-600 font-bold">{item.step}</span>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                                            <p className="text-gray-600">{item.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                            What Our Clients Say
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Don't just take our word for it - hear from our satisfied clients
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                name: 'John Smith',
                                company: 'TechCorp Solutions',
                                content: 'Magool Tech transformed our business operations with their Odoo implementation. The results exceeded our expectations.',
                                rating: 5
                            },
                            {
                                name: 'Sarah Johnson',
                                company: 'Digital Innovations',
                                content: 'Their digital marketing strategies increased our online presence by 300%. Highly recommended!',
                                rating: 5
                            },
                            {
                                name: 'Michael Chen',
                                company: 'Secure Systems Inc',
                                content: 'The biometric security solution they implemented has significantly improved our security posture.',
                                rating: 5
                            }
                        ].map((testimonial, index) => (
                            <div key={index} className="bg-gray-50 rounded-2xl p-8">
                                <div className="flex items-center mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                                    ))}
                                </div>
                                <p className="text-gray-700 mb-6 italic">
                                    "{testimonial.content}"
                                </p>
                                <div>
                                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                                    <div className="text-green-600">{testimonial.company}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-green-600">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                            Ready to Get Started?
                        </h2>
                        <p className="text-xl text-green-100 mb-8">
                            Let's discuss your project and find the perfect solution for your business needs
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
                                View Our Work
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
