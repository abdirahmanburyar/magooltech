import React from 'react'
import { Link } from '@inertiajs/react'
import { Play, ArrowRight } from 'lucide-react'

export default function Hero() {
    return (
        <section className="relative bg-gradient-to-br from-green-50 to-blue-50 py-20 lg:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                                IT services built
                                <span className="block text-green-600">
                                    Specifically for your business.
                                </span>
                            </h1>
                            <p className="text-xl text-gray-600 leading-relaxed">
                                Transform your business with our comprehensive technology services including 
                                Odoo ERP implementation, strategic digital marketing, advanced biometric 
                                security solutions, and expert IT consulting.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href="#services"
                                className="inline-flex items-center justify-center px-8 py-4 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition-colors duration-200"
                            >
                                All Solution
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                            <Link
                                href="#contact"
                                className="inline-flex items-center justify-center px-8 py-4 border-2 border-green-600 text-green-600 font-semibold rounded-full hover:bg-green-600 hover:text-white transition-colors duration-200"
                            >
                                <Play className="mr-2 h-5 w-5" />
                                See live video
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-8 pt-8">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-green-600">500+</div>
                                <div className="text-sm text-gray-600">Projects Complete</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-green-600">98%</div>
                                <div className="text-sm text-gray-600">Client Satisfaction</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-green-600">24/7</div>
                                <div className="text-sm text-gray-600">Support Available</div>
                            </div>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="relative">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="/assets/images/1.jpg"
                                alt="Technology Solutions"
                                className="w-full h-96 lg:h-[500px] object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                        </div>
                        
                        {/* Floating elements */}
                        <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-4">
                            <div className="flex items-center space-x-2">
                                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                <span className="text-sm font-medium text-gray-700">Live Support</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
