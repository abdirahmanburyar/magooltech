import React from 'react'
import Layout from '../Layouts/Layout'
import { Link } from '@inertiajs/react'
import { Calendar, User, ArrowRight, Tag, Clock, Share2 } from 'lucide-react'

export default function PostDetail({ post, relatedPosts }) {
    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    const readingTime = Math.ceil(post.content?.split(' ').length / 200) || 5

    return (
        <Layout>
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="px-4 py-2 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                                {post.category || 'Technology'}
                            </span>
                            <div className="flex items-center text-gray-500 text-sm">
                                <Calendar className="w-4 h-4 mr-1" />
                                {formatDate(post.published_at)}
                            </div>
                            <div className="flex items-center text-gray-500 text-sm">
                                <Clock className="w-4 h-4 mr-1" />
                                {readingTime} min read
                            </div>
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                            {post.title}
                        </h1>
                        <p className="text-xl text-gray-600 leading-relaxed mb-8">
                            {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <div className="w-12 h-12 bg-gray-200 rounded-full mr-4 flex items-center justify-center">
                                    <User className="w-6 h-6 text-gray-500" />
                                </div>
                                <div>
                                    <div className="font-semibold text-gray-900">
                                        {post.author || 'Magool Tech Team'}
                                    </div>
                                    <div className="text-gray-500 text-sm">
                                        {post.author_title || 'Content Writer'}
                                    </div>
                                </div>
                            </div>
                            <button className="flex items-center text-gray-600 hover:text-green-600 transition-colors duration-200">
                                <Share2 className="w-5 h-5 mr-2" />
                                Share
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Image */}
            {post.image && (
                <section className="py-8 bg-white">
                    <div className="container-custom">
                        <div className="max-w-4xl mx-auto">
                            <img 
                                src={post.image} 
                                alt={post.title}
                                className="w-full h-96 object-cover rounded-2xl shadow-lg"
                                onError={(e) => {
                                    e.target.style.display = 'none'
                                }}
                            />
                        </div>
                    </div>
                </section>
            )}

            {/* Article Content */}
            <section className="py-20 bg-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <div className="prose prose-lg max-w-none">
                            <div dangerouslySetInnerHTML={{ __html: post.content }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
                <section className="py-8 bg-gray-50">
                    <div className="container-custom">
                        <div className="max-w-4xl mx-auto">
                            <div className="flex items-center flex-wrap gap-2">
                                <Tag className="w-5 h-5 text-gray-500 mr-2" />
                                {post.tags.map((tag, index) => (
                                    <span 
                                        key={index}
                                        className="px-3 py-1 bg-white text-gray-700 rounded-full text-sm font-medium hover:bg-green-100 hover:text-green-700 transition-colors duration-200 cursor-pointer"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Related Posts */}
            {relatedPosts && relatedPosts.length > 0 && (
                <section className="py-20 bg-gray-50">
                    <div className="container-custom">
                        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                            Related Articles
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {relatedPosts.map((relatedPost) => (
                                <article key={relatedPost.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                                    <div className="aspect-w-16 aspect-h-9">
                                        <img 
                                            src={relatedPost.image || '/assets/images/blog-placeholder.jpg'} 
                                            alt={relatedPost.title}
                                            className="w-full h-48 object-cover"
                                            onError={(e) => {
                                                e.target.src = '/assets/images/blog-placeholder.jpg'
                                            }}
                                        />
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center gap-4 mb-3">
                                            <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                                                {relatedPost.category || 'Technology'}
                                            </span>
                                            <div className="flex items-center text-gray-500 text-sm">
                                                <Calendar className="w-4 h-4 mr-1" />
                                                {formatDate(relatedPost.published_at)}
                                            </div>
                                        </div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                                            {relatedPost.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4 line-clamp-3">
                                            {relatedPost.excerpt || relatedPost.content?.substring(0, 120) + '...'}
                                        </p>
                                        <Link
                                            href={`/blog/${relatedPost.slug}`}
                                            className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors duration-200"
                                        >
                                            Read More
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Newsletter Signup */}
            <section className="py-20 bg-green-600">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-white mb-6">
                            Stay Updated
                        </h2>
                        <p className="text-xl text-green-100 mb-8">
                            Subscribe to our newsletter and never miss the latest insights and updates
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-6 py-3 rounded-full border-0 focus:ring-2 focus:ring-white focus:ring-opacity-50"
                            />
                            <button className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-200">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}
