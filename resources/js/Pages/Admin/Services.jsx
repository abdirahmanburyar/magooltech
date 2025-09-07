import React, { useState } from 'react'
import AdminLayout from '../../Layouts/AdminLayout'
import { Link, router } from '@inertiajs/react'
import { 
    Plus, 
    Edit, 
    Trash2, 
    Eye, 
    Search,
    Filter,
    MoreVertical,
    Cog
} from 'lucide-react'

export default function Services({ services }) {
    const [searchTerm, setSearchTerm] = useState('')
    const [filterStatus, setFilterStatus] = useState('all')

    const filteredServices = services?.filter(service => {
        const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            service.description.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesStatus = filterStatus === 'all' || 
                            (filterStatus === 'active' && service.is_active) ||
                            (filterStatus === 'inactive' && !service.is_active)
        return matchesSearch && matchesStatus
    }) || []

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this service?')) {
            router.delete(`/admin/services/${id}`)
        }
    }

    const toggleStatus = (service) => {
        router.patch(`/admin/services/${service.id}`, {
            is_active: !service.is_active
        })
    }

    return (
        <AdminLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="sm:flex sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Services</h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Manage your services and their details
                        </p>
                    </div>
                    <div className="mt-4 sm:mt-0">
                        <Link
                            href="/admin/services/create"
                            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                        >
                            <Plus className="h-4 w-4 mr-2" />
                            Add Service
                        </Link>
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-white p-4 rounded-lg shadow">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div>
                            <label htmlFor="search" className="block text-sm font-medium text-gray-700">
                                Search
                            </label>
                            <div className="mt-1 relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <input
                                    type="text"
                                    id="search"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                                    placeholder="Search services..."
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                                Status
                            </label>
                            <select
                                id="status"
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                            >
                                <option value="all">All Services</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Services Table */}
                <div className="bg-white shadow overflow-hidden sm:rounded-md">
                    {filteredServices.length > 0 ? (
                        <ul className="divide-y divide-gray-200">
                            {filteredServices.map((service) => (
                                <li key={service.id}>
                                    <div className="px-4 py-4 flex items-center justify-between hover:bg-gray-50">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0">
                                                <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
                                                    <Cog className="h-5 w-5 text-green-600" />
                                                </div>
                                            </div>
                                            <div className="ml-4">
                                                <div className="flex items-center">
                                                    <p className="text-sm font-medium text-gray-900">
                                                        {service.title}
                                                    </p>
                                                    <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                        service.is_active 
                                                            ? 'bg-green-100 text-green-800' 
                                                            : 'bg-gray-100 text-gray-800'
                                                    }`}>
                                                        {service.is_active ? 'Active' : 'Inactive'}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-gray-500 line-clamp-2">
                                                    {service.description}
                                                </p>
                                                <div className="mt-1 flex items-center text-xs text-gray-500">
                                                    <span>Category: {service.category || 'Uncategorized'}</span>
                                                    <span className="mx-2">•</span>
                                                    <span>Order: {service.sort_order}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Link
                                                href={`/services/${service.slug}`}
                                                target="_blank"
                                                className="text-gray-400 hover:text-gray-600"
                                                title="View on website"
                                            >
                                                <Eye className="h-4 w-4" />
                                            </Link>
                                            <Link
                                                href={`/admin/services/${service.id}/edit`}
                                                className="text-gray-400 hover:text-gray-600"
                                                title="Edit service"
                                            >
                                                <Edit className="h-4 w-4" />
                                            </Link>
                                            <button
                                                onClick={() => toggleStatus(service)}
                                                className={`text-sm font-medium ${
                                                    service.is_active 
                                                        ? 'text-orange-600 hover:text-orange-500' 
                                                        : 'text-green-600 hover:text-green-500'
                                                }`}
                                                title={service.is_active ? 'Deactivate' : 'Activate'}
                                            >
                                                {service.is_active ? 'Deactivate' : 'Activate'}
                                            </button>
                                            <button
                                                onClick={() => handleDelete(service.id)}
                                                className="text-red-400 hover:text-red-600"
                                                title="Delete service"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-center py-12">
                            <Cog className="mx-auto h-12 w-12 text-gray-400" />
                            <h3 className="mt-2 text-sm font-medium text-gray-900">No services found</h3>
                            <p className="mt-1 text-sm text-gray-500">
                                {searchTerm || filterStatus !== 'all' 
                                    ? 'Try adjusting your search or filter criteria.'
                                    : 'Get started by creating a new service.'
                                }
                            </p>
                            <div className="mt-6">
                                <Link
                                    href="/admin/services/create"
                                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                                >
                                    <Plus className="h-4 w-4 mr-2" />
                                    Add Service
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    )
}
