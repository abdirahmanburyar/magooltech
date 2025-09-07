import { Head, Link, useForm } from '@inertiajs/react'
import AdminLayout from '@/Layouts/AdminLayout'
import { Plus, Edit, Trash2, Eye, EyeOff, Calendar, Star, Users, Clock } from 'lucide-react'

export default function Portfolio({ portfolios }) {
    const { delete: destroy } = useForm()

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this portfolio item?')) {
            destroy(route('admin.portfolio.destroy', id))
        }
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'published':
                return 'bg-green-100 text-green-800'
            case 'draft':
                return 'bg-yellow-100 text-yellow-800'
            case 'archived':
                return 'bg-gray-100 text-gray-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <AdminLayout>
            <Head title="Portfolio Management" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Portfolio Management</h1>
                        <p className="text-gray-600">Manage your portfolio projects and case studies</p>
                    </div>
                    <Link
                        href={route('admin.portfolio.create')}
                        className="btn-primary flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        Add Portfolio Item
                    </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-gray-900">{portfolios.length}</div>
                        <div className="text-sm text-gray-600">Total Projects</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-green-600">
                            {portfolios.filter(project => project.status === 'published').length}
                        </div>
                        <div className="text-sm text-gray-600">Published</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-yellow-600">
                            {portfolios.filter(project => project.is_featured).length}
                        </div>
                        <div className="text-sm text-gray-600">Featured</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-blue-600">
                            {new Set(portfolios.map(project => project.category)).size}
                        </div>
                        <div className="text-sm text-gray-600">Categories</div>
                    </div>
                </div>

                {/* Portfolio Grid */}
                <div className="bg-white rounded-lg shadow">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h3 className="text-lg font-medium text-gray-900">Portfolio Projects</h3>
                    </div>
                    
                    {portfolios.length === 0 ? (
                        <div className="p-8 text-center">
                            <div className="text-gray-400 mb-4">
                                <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No portfolio items yet</h3>
                            <p className="text-gray-600 mb-4">Get started by adding your first portfolio project.</p>
                            <Link
                                href={route('admin.portfolio.create')}
                                className="btn-primary"
                            >
                                Add Portfolio Item
                            </Link>
                        </div>
                    ) : (
                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {portfolios.map((project) => (
                                    <div key={project.id} className="group relative bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                                        {/* Project Image */}
                                        <div className="aspect-video bg-gray-100 relative overflow-hidden">
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                            
                                            {/* Status Badges */}
                                            <div className="absolute top-2 left-2 flex gap-1">
                                                {project.is_featured && (
                                                    <span className="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                                                        <Star className="w-3 h-3" />
                                                        Featured
                                                    </span>
                                                )}
                                                <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(project.status)}`}>
                                                    {project.status}
                                                </span>
                                            </div>

                                            {/* Actions Overlay */}
                                            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                                <Link
                                                    href={route('admin.portfolio.edit', project.id)}
                                                    className="p-2 bg-white text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(project.id)}
                                                    className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Project Content */}
                                        <div className="p-4">
                                            <h4 className="font-medium text-gray-900 mb-1 line-clamp-1">
                                                {project.title}
                                            </h4>
                                            
                                            {project.client_name && (
                                                <p className="text-sm text-blue-600 font-medium mb-2">
                                                    {project.client_name}
                                                </p>
                                            )}

                                            {project.excerpt && (
                                                <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                                                    {project.excerpt}
                                                </p>
                                            )}

                                            {/* Project Details */}
                                            <div className="space-y-2 mb-3">
                                                {project.category && (
                                                    <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                                                        {project.category}
                                                    </span>
                                                )}
                                                
                                                <div className="flex items-center gap-4 text-xs text-gray-500">
                                                    {project.duration && (
                                                        <div className="flex items-center gap-1">
                                                            <Clock className="w-3 h-3" />
                                                            {project.duration}
                                                        </div>
                                                    )}
                                                    {project.team_size && (
                                                        <div className="flex items-center gap-1">
                                                            <Users className="w-3 h-3" />
                                                            {project.team_size} members
                                                        </div>
                                                    )}
                                                </div>

                                                {project.project_date && (
                                                    <div className="flex items-center gap-1 text-xs text-gray-500">
                                                        <Calendar className="w-3 h-3" />
                                                        {new Date(project.project_date).toLocaleDateString()}
                                                    </div>
                                                )}
                                            </div>

                                            {/* Tags */}
                                            {project.tags && project.tags.length > 0 && (
                                                <div className="flex flex-wrap gap-1 mb-2">
                                                    {project.tags.slice(0, 3).map((tag, index) => (
                                                        <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                    {project.tags.length > 3 && (
                                                        <span className="text-xs text-gray-400">
                                                            +{project.tags.length - 3} more
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    )
}
