import React from 'react'
import { Link } from '@inertiajs/react'
import { Calendar, User, ArrowRight } from 'lucide-react'

export default function Blog({ posts }) {
    return (
        <section id="blog" className="section-padding bg-white">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                        Latest Insights
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Stay updated with technology trends and digital tips
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts?.map((post) => (
                        <article key={post.id} className="group">
                            <div className="bg-white rounded-2xl overflow-hidden shadow-custom hover:shadow-xl transition-all duration-300">
                                <div className="aspect-w-16 aspect-h-9 bg-gray-200">
                                    <img
                                        src={post.featured_image || '/assets/images/1.jpg'}
                                        alt={post.title}
                                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                                        <span className="flex items-center">
                                            <Calendar className="w-4 h-4 mr-1" />
                                            {new Date(post.published_at).toLocaleDateString()}
                                        </span>
                                        <span className="flex items-center">
                                            <User className="w-4 h-4 mr-1" />
                                            {post.user?.name}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-green-600 transition-colors duration-200">
                                        {post.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed mb-4">
                                        {post.excerpt || post.content.substring(0, 120) + '...'}
                                    </p>
                                    <Link
                                        href={`/blog/${post.slug}`}
                                        className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors duration-200"
                                    >
                                        Read More
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link
                        href="/blog"
                        className="btn-primary"
                    >
                        View All Posts
                    </Link>
                </div>
            </div>
        </section>
    )
}
