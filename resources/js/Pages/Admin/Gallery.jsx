import { Head, Link, useForm } from '@inertiajs/react'
import AdminLayout from '@/Layouts/AdminLayout'
import { Plus, Edit, Trash2, Eye, EyeOff, Star } from 'lucide-react'

export default function Gallery({ galleries }) {
    const { delete: destroy } = useForm()

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this gallery item?')) {
            destroy(route('admin.gallery.destroy', id))
        }
    }

    const toggleStatus = (id, currentStatus) => {
        // This would need to be implemented with a separate route for toggling status
        console.log('Toggle status for gallery item:', id, currentStatus)
    }

    return (
        <AdminLayout>
            <Head title="Gallery Management" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Gallery Management</h1>
                        <p className="text-gray-600">Manage your gallery items and media</p>
                    </div>
                    <Link
                        href={route('admin.gallery.create')}
                        className="btn-primary flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        Add Gallery Item
                    </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-gray-900">{galleries.length}</div>
                        <div className="text-sm text-gray-600">Total Items</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-green-600">
                            {galleries.filter(item => item.is_active).length}
                        </div>
                        <div className="text-sm text-gray-600">Active Items</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-yellow-600">
                            {galleries.filter(item => item.is_featured).length}
                        </div>
                        <div className="text-sm text-gray-600">Featured Items</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-blue-600">
                            {new Set(galleries.map(item => item.category)).size}
                        </div>
                        <div className="text-sm text-gray-600">Categories</div>
                    </div>
                </div>

                {/* Gallery Grid */}
                <div className="bg-white rounded-lg shadow">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h3 className="text-lg font-medium text-gray-900">Gallery Items</h3>
                    </div>
                    
                    {galleries.length === 0 ? (
                        <div className="p-8 text-center">
                            <div className="text-gray-400 mb-4">
                                <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No gallery items yet</h3>
                            <p className="text-gray-600 mb-4">Get started by adding your first gallery item.</p>
                            <Link
                                href={route('admin.gallery.create')}
                                className="btn-primary"
                            >
                                Add Gallery Item
                            </Link>
                        </div>
                    ) : (
                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {galleries.map((item) => (
                                    <div key={item.id} className="group relative bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                                        {/* Images */}
                                        <div className="aspect-square bg-gray-100 relative overflow-hidden">
                                            {item.images && item.images.length > 0 ? (
                                                <div className="relative w-full h-full">
                                                    <img
                                                        src={item.images[0].startsWith('http') ? item.images[0] : `/storage/${item.images[0]}`}
                                                        alt={item.title}
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                        onError={(e) => {
                                                            e.target.style.display = 'none';
                                                            e.target.nextSibling.style.display = 'flex';
                                                        }}
                                                    />
                                                    <div className="hidden w-full h-full bg-gray-100 items-center justify-center text-gray-500">
                                                        <span>Image not found</span>
                                                    </div>
                                                    {item.images.length > 1 && (
                                                        <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                                                            +{item.images.length - 1} more
                                                        </div>
                                                    )}
                                                </div>
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-400">
                                                    <span>No images</span>
                                                </div>
                                            )}
                                            
                                            {/* Status Badges */}
                                            <div className="absolute top-2 left-2 flex gap-1">
                                                {item.is_featured && (
                                                    <span className="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                                                        <Star className="w-3 h-3" />
                                                        Featured
                                                    </span>
                                                )}
                                                <span className={`text-xs px-2 py-1 rounded-full ${
                                                    item.is_active 
                                                        ? 'bg-green-500 text-white' 
                                                        : 'bg-gray-500 text-white'
                                                }`}>
                                                    {item.is_active ? 'Active' : 'Inactive'}
                                                </span>
                                            </div>

                                            {/* Actions Overlay */}
                                            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                                <Link
                                                    href={route('admin.gallery.edit', item.id)}
                                                    className="p-2 bg-white text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="p-4">
                                            <h4 className="font-medium text-gray-900 mb-1 line-clamp-1">
                                                {item.title}
                                            </h4>
                                            {item.description && (
                                                <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                                                    {item.description}
                                                </p>
                                            )}
                                            {item.category && (
                                                <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                                                    {item.category}
                                                </span>
                                            )}
                                            <div className="mt-2 text-xs text-gray-500">
                                                Order: {item.sort_order}
                                            </div>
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
