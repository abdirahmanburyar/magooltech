import { Building2, ExternalLink } from 'lucide-react'

export default function Partners({ partners }) {
    if (!partners || partners.length === 0) {
        return null
    }

    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Trusted by Industry Leaders
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        We're proud to work with some of the most innovative companies in the industry
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-8 items-center">
                    {partners.map((partner) => (
                        <div
                            key={partner.id}
                            className="group flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
                        >
                            {partner.website ? (
                                <a
                                    href={partner.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center group-hover:scale-105 transition-transform duration-300"
                                >
                                    <img
                                        src={partner.logo}
                                        alt={partner.name}
                                        className="max-h-12 max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                                    />
                                </a>
                            ) : (
                                <div className="flex items-center justify-center">
                                    <img
                                        src={partner.logo}
                                        alt={partner.name}
                                        className="max-h-12 max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                                    />
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Optional: Show partner descriptions in a more detailed view */}
                {partners.some(partner => partner.description) && (
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {partners
                            .filter(partner => partner.description)
                            .slice(0, 3)
                            .map((partner) => (
                                <div
                                    key={partner.id}
                                    className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0">
                                            <img
                                                src={partner.logo}
                                                alt={partner.name}
                                                className="w-12 h-12 object-contain"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-gray-900 mb-2">
                                                {partner.name}
                                            </h3>
                                            <p className="text-gray-600 text-sm leading-relaxed">
                                                {partner.description}
                                            </p>
                                            {partner.website && (
                                                <a
                                                    href={partner.website}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1 text-green-600 hover:text-green-700 text-sm font-medium mt-2"
                                                >
                                                    Visit Website
                                                    <ExternalLink className="w-3 h-3" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                    </div>
                )}
            </div>
        </section>
    )
}
