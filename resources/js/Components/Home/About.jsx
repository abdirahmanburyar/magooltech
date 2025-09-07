import React from 'react'
import { Link } from '@inertiajs/react'
import { CheckCircle } from 'lucide-react'

const stats = [
    { number: '500+', label: 'Projects Complete' },
    { number: '98%', label: 'Satisfied Customers' },
    { number: '24/7', label: 'Support Available' },
    { number: '5+', label: 'Years Experience' }
]

export default function About() {
    return (
        <section id="about" className="section-padding bg-gray-50">
            <div className="container-custom">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div>
                        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                            About us
                        </h2>
                        <h3 className="text-2xl font-semibold text-gray-800 mb-6">
                            Welcome to Magool Tech Solutions
                        </h3>
                        <p className="text-lg text-gray-600 leading-relaxed mb-8">
                            Magool Tech Solutions is a dynamic technology firm that offers a diverse range of 
                            specialized services to public, private, and non-profit organizations. Established with 
                            a vision for excellence, the company has experienced substantial growth, boasting a team 
                            of talented professionals dedicated to delivering innovative solutions.
                        </p>
                        <p className="text-lg text-gray-600 leading-relaxed mb-8">
                            Our ultimate goal is to establish ourselves as a premier technology partner in the region, 
                            delivering unparalleled value to clients through cost-effective, scalable, reliable, timely, 
                            and top-notch Odoo ERP, Digital Marketing, Biometric Devices, and IT consulting services.
                        </p>
                        <Link
                            href="#contact"
                            className="btn-primary inline-flex items-center"
                        >
                            Contact us
                            <CheckCircle className="ml-2 h-5 w-5" />
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-6">
                        {stats.map((stat, index) => (
                            <div key={index} className="bg-white rounded-2xl p-6 text-center shadow-custom">
                                <div className="text-3xl font-bold text-green-600 mb-2">
                                    {stat.number}
                                </div>
                                <div className="text-sm text-gray-600 font-medium">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
