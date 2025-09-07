import React from 'react'
import AdminLayout from '../../Layouts/AdminLayout'
import { Link } from '@inertiajs/react'
import { 
    BarChart3, 
    TrendingUp, 
    Users, 
    FileText, 
    Briefcase, 
    MessageSquare,
    Eye,
    Edit,
    Plus
} from 'lucide-react'

export default function Dashboard({ stats, recentPosts, recentPortfolios, recentContacts, recentUsers }) {
    const statCards = [
        {
            name: 'Total Services',
            value: stats?.services || 0,
            icon: TrendingUp,
            color: 'bg-blue-500',
            href: '/admin/services'
        },
        {
            name: 'Blog Posts',
            value: stats?.posts || 0,
            icon: FileText,
            color: 'bg-green-500',
            href: '/admin/posts'
        },
        {
            name: 'Portfolio Items',
            value: stats?.portfolios || 0,
            icon: Briefcase,
            color: 'bg-purple-500',
            href: '/admin/portfolio'
        },
        {
            name: 'Contact Messages',
            value: stats?.contacts || 0,
            icon: MessageSquare,
            color: 'bg-orange-500',
            href: '/admin/contacts'
        },
        {
            name: 'Total Users',
            value: stats?.users || 0,
            icon: Users,
            color: 'bg-indigo-500',
            href: '/admin/users'
        }
    ]

    return (
        <AdminLayout>
            <div className="space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Welcome back! Here's what's happening with your website.
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {statCards.map((card) => (
                        <Link
                            key={card.name}
                            href={card.href}
                            className="relative overflow-hidden rounded-lg bg-white px-4 py-5 shadow hover:shadow-md transition-shadow duration-200"
                        >
                            <div className="flex items-center">
                                <div className="flex-shrink-0">
                                    <div className={`rounded-md p-3 ${card.color}`}>
                                        <card.icon className="h-6 w-6 text-white" />
                                    </div>
                                </div>
                                <div className="ml-5 w-0 flex-1">
                                    <dl>
                                        <dt className="text-sm font-medium text-gray-500 truncate">
                                            {card.name}
                                        </dt>
                                        <dd className="text-lg font-medium text-gray-900">
                                            {card.value}
                                        </dd>
                                    </dl>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Recent Blog Posts */}
                    <div className="bg-white shadow rounded-lg">
                        <div className="px-4 py-5 sm:p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-medium text-gray-900">Recent Blog Posts</h3>
                                <Link
                                    href="/admin/posts"
                                    className="text-sm text-green-600 hover:text-green-500"
                                >
                                    View all
                                </Link>
                            </div>
                            <div className="space-y-3">
                                {recentPosts?.length > 0 ? (
                                    recentPosts.map((post) => (
                                        <div key={post.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-gray-900 truncate">
                                                    {post.title}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    {new Date(post.created_at).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Link
                                                    href={`/blog/${post.slug}`}
                                                    target="_blank"
                                                    className="text-gray-400 hover:text-gray-600"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Link>
                                                <Link
                                                    href={`/admin/posts/${post.id}/edit`}
                                                    className="text-gray-400 hover:text-gray-600"
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </Link>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-500">No blog posts yet.</p>
                                )}
                            </div>
                            <div className="mt-4">
                                <Link
                                    href="/admin/posts/create"
                                    className="inline-flex items-center text-sm text-green-600 hover:text-green-500"
                                >
                                    <Plus className="h-4 w-4 mr-1" />
                                    Create new post
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Recent Portfolio Items */}
                    <div className="bg-white shadow rounded-lg">
                        <div className="px-4 py-5 sm:p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-medium text-gray-900">Recent Portfolio Items</h3>
                                <Link
                                    href="/admin/portfolio"
                                    className="text-sm text-green-600 hover:text-green-500"
                                >
                                    View all
                                </Link>
                            </div>
                            <div className="space-y-3">
                                {recentPortfolios?.length > 0 ? (
                                    recentPortfolios.map((portfolio) => (
                                        <div key={portfolio.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-gray-900 truncate">
                                                    {portfolio.title}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    {portfolio.client_name} • {new Date(portfolio.project_date).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Link
                                                    href={`/portfolio/${portfolio.slug}`}
                                                    target="_blank"
                                                    className="text-gray-400 hover:text-gray-600"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Link>
                                                <Link
                                                    href={`/admin/portfolio/${portfolio.id}/edit`}
                                                    className="text-gray-400 hover:text-gray-600"
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </Link>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-500">No portfolio items yet.</p>
                                )}
                            </div>
                            <div className="mt-4">
                                <Link
                                    href="/admin/portfolio/create"
                                    className="inline-flex items-center text-sm text-green-600 hover:text-green-500"
                                >
                                    <Plus className="h-4 w-4 mr-1" />
                                    Add new project
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Recent Users */}
                    <div className="bg-white shadow rounded-lg">
                        <div className="px-4 py-5 sm:p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-medium text-gray-900">Recent Users</h3>
                                <Link
                                    href="/admin/users"
                                    className="text-sm text-green-600 hover:text-green-500"
                                >
                                    View all
                                </Link>
                            </div>
                            <div className="space-y-3">
                                {recentUsers?.length > 0 ? (
                                    recentUsers.map((user) => (
                                        <div key={user.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-gray-900 truncate">
                                                    {user.name}
                                                </p>
                                                <p className="text-sm text-gray-500 truncate">
                                                    {user.email}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    {new Date(user.created_at).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                    user.email_verified_at
                                                        ? 'bg-green-100 text-green-800'
                                                        : 'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                    {user.email_verified_at ? 'Verified' : 'Pending'}
                                                </span>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-gray-500">No users yet.</p>
                                )}
                            </div>
                            <div className="mt-4">
                                <Link
                                    href="/admin/users/create"
                                    className="inline-flex items-center text-sm text-green-600 hover:text-green-500"
                                >
                                    <Plus className="h-4 w-4 mr-1" />
                                    Add new user
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Contact Messages */}
                <div className="bg-white shadow rounded-lg">
                    <div className="px-4 py-5 sm:p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-medium text-gray-900">Recent Contact Messages</h3>
                            <Link
                                href="/admin/contacts"
                                className="text-sm text-green-600 hover:text-green-500"
                            >
                                View all
                            </Link>
                        </div>
                        <div className="space-y-3">
                            {recentContacts?.length > 0 ? (
                                recentContacts.map((contact) => (
                                    <div key={contact.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-gray-900">
                                                {contact.name}
                                            </p>
                                            <p className="text-sm text-gray-500 truncate">
                                                {contact.email}
                                            </p>
                                            <p className="text-sm text-gray-600 truncate">
                                                {contact.message}
                                            </p>
                                        </div>
                                        <div className="text-sm text-gray-500">
                                            {new Date(contact.created_at).toLocaleDateString()}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-gray-500">No contact messages yet.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    )
}
