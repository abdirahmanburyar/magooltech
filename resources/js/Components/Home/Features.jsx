import React from 'react'
import { Lightbulb, TrendingUp, Users, Cog } from 'lucide-react'

const features = [
    {
        icon: Lightbulb,
        title: 'Expert Advice',
        description: 'Tailored solutions in Odoo ERP, Digital Marketing, Biometric Devices, and IT Consulting, delivering value through professionals and innovative strategies.'
    },
    {
        icon: TrendingUp,
        title: 'Result Based',
        description: 'With expertise spanning technology services, we prioritize tangible results for businesses seeking digital transformation and growth.'
    },
    {
        icon: Users,
        title: 'Professional Team',
        description: 'With a diverse team of experts, we offer comprehensive solutions tailored to meet the unique needs of modern businesses.'
    },
    {
        icon: Cog,
        title: 'Optimal Planning',
        description: 'With meticulous attention to detail and a forward-thinking mindset, our team collaborates closely with clients to develop tailored plans.'
    }
]

export default function Features() {
    return (
        <section className="section-padding bg-white">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="text-center group">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-2xl mb-6 group-hover:bg-green-600 transition-colors duration-300">
                                <feature.icon className="w-8 h-8 text-green-600 group-hover:text-white transition-colors duration-300" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
