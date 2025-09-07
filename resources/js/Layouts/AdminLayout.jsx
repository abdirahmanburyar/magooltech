import React, { useState } from 'react'
import { Link, usePage, Head } from '@inertiajs/react'
import { 
    LayoutDashboard, 
    Cog, 
    TrendingUp, 
    Fingerprint, 
    Lightbulb, 
    FileText, 
    Briefcase, 
    MessageSquare, 
    Settings, 
    LogOut, 
    Menu, 
    X,
    User,
    BarChart3,
    Building2,
    Image,
    Camera,
    Star,
    Users
} from 'lucide-react'

export default function AdminLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const { auth, csrf_token } = usePage().props

    const navigation = [
        { name: 'Dashboard', href: '/admin', icon: LayoutDashboard, current: true },
        { name: 'Services', href: '/admin/services', icon: Cog },
        { name: 'Blog Posts', href: '/admin/posts', icon: FileText },
        { name: 'Portfolio', href: '/admin/portfolio', icon: Briefcase },
        { name: 'Contacts', href: '/admin/contacts', icon: MessageSquare },
        { name: 'Users', href: '/admin/users', icon: User },
        { name: 'Partners', href: '/admin/partners', icon: Building2 },
        { name: 'Slideshow', href: '/admin/slides', icon: Image },
        { name: 'Gallery', href: '/admin/gallery', icon: Camera },
        { name: 'Testimonials', href: '/admin/testimonials', icon: Star },
        { name: 'Team', href: '/admin/team', icon: Users },
        { name: 'Settings', href: '/admin/settings', icon: Settings },
    ]

    return (
        <div className="min-h-screen bg-gray-50">
            <Head>
                <meta name="csrf-token" content={csrf_token} />
            </Head>
            {/* Mobile sidebar */}
            <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
                <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
                <div className="fixed inset-y-0 left-0 flex w-64 flex-col bg-white">
                    <div className="flex h-16 items-center justify-between px-4">
                        <img
                            src="/assets/images/logo.png"
                            alt="Magool Tech Solutions"
                            className="h-8 w-auto"
                        />
                        <button
                            onClick={() => setSidebarOpen(false)}
                            className="text-gray-400 hover:text-gray-600"
                        >
                            <X className="h-6 w-6" />
                        </button>
                    </div>
                    <nav className="flex-1 space-y-1 px-2 py-4">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                            >
                                <item.icon className="mr-3 h-5 w-5" />
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>

            {/* Desktop sidebar */}
            <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
                <div className="flex flex-col flex-grow bg-white border-r border-gray-200">
                    <div className="flex h-16 items-center px-4">
                        <img
                            src="/assets/images/logo.png"
                            alt="Magool Tech Solutions"
                            className="h-8 w-auto"
                        />
                        <span className="ml-2 text-lg font-semibold text-gray-900">Admin</span>
                    </div>
                    <nav className="flex-1 space-y-1 px-2 py-4">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                            >
                                <item.icon className="mr-3 h-5 w-5" />
                                {item.name}
                            </Link>
                        ))}
                    </nav>
                    <div className="flex-shrink-0 border-t border-gray-200 p-4">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center">
                                    <User className="h-5 w-5 text-gray-600" />
                                </div>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium text-gray-700">{auth.user.name}</p>
                                <p className="text-xs text-gray-500">{auth.user.email}</p>
                            </div>
                        </div>
                        <Link
                            href="/logout"
                            method="post"
                            className="mt-3 flex items-center text-sm text-gray-600 hover:text-gray-900"
                        >
                            <LogOut className="mr-2 h-4 w-4" />
                            Sign out
                        </Link>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="lg:pl-64">
                {/* Top bar */}
                <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
                    <button
                        type="button"
                        className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <Menu className="h-6 w-6" />
                    </button>
                    <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
                        <div className="flex flex-1"></div>
                        <div className="flex items-center gap-x-4 lg:gap-x-6">
                            <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" />
                            <div className="flex items-center gap-x-4 lg:gap-x-6">
                                <div className="relative">
                                    <div className="flex items-center">
                                        <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center">
                                            <User className="h-5 w-5 text-gray-600" />
                                        </div>
                                        <span className="ml-2 text-sm font-medium text-gray-700">{auth.user.name}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page content */}
                <main className="py-6">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}
