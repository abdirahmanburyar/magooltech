import React from 'react'
import { Link } from '@inertiajs/react'
import { ArrowRight, Cog, TrendingUp, Fingerprint, Lightbulb } from 'lucide-react'

const serviceIcons = {
    'odoo-erp': Cog,
    'digital-marketing': TrendingUp,
    'biometric-devices': Fingerprint,
    'it-consulting': Lightbulb
}

export default function Services({ services }) {
    return (
        <section id="services" className="section-padding bg-white">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                        Our Services
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Comprehensive technology solutions tailored to your business needs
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

                <div className="text-center mt-12">
                    <Link
                        href="/services"
                        className="btn-primary"
                    >
                        View All Services
                    </Link>
                </div>
            </div>
        </section>
    )
}
