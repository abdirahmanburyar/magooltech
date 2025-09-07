import React, { useState } from 'react'
import AdminLayout from '../../Layouts/AdminLayout'
import { Link } from '@inertiajs/react'
import { 
    MessageSquare, 
    Search,
    Mail,
    Phone,
    Calendar,
    Eye,
    Trash2
} from 'lucide-react'

export default function Contacts({ contacts }) {
    const [searchTerm, setSearchTerm] = useState('')

    const filteredContacts = contacts?.filter(contact => 
        contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.message.toLowerCase().includes(searchTerm.toLowerCase())
    ) || []

    return (
        <AdminLayout>
            <div className="space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Contact Messages</h1>
                    <p className="mt-1 text-sm text-gray-500">
                        View and manage contact form submissions
                    </p>
                </div>

                {/* Search */}
                <div className="bg-white p-4 rounded-lg shadow">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 block w-full border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm"
                            placeholder="Search messages..."
                        />
                    </div>
                </div>

                {/* Contacts List */}
                <div className="bg-white shadow overflow-hidden sm:rounded-md">
                    {filteredContacts.length > 0 ? (
                        <ul className="divide-y divide-gray-200">
                            {filteredContacts.map((contact) => (
                                <li key={contact.id}>
                                    <div className="px-4 py-4 hover:bg-gray-50">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0">
                                                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                                                        <MessageSquare className="h-5 w-5 text-green-600" />
                                                    </div>
                                                </div>
                                                <div className="ml-4">
                                                    <div className="flex items-center">
                                                        <p className="text-sm font-medium text-gray-900">
                                                            {contact.name}
                                                        </p>
                                                        <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                            New
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center text-sm text-gray-500">
                                                        <Mail className="h-4 w-4 mr-1" />
                                                        {contact.email}
                                                        {contact.phone && (
                                                            <>
                                                                <span className="mx-2">•</span>
                                                                <Phone className="h-4 w-4 mr-1" />
                                                                {contact.phone}
                                                            </>
                                                        )}
                                                    </div>
                                                    <p className="mt-1 text-sm text-gray-600 line-clamp-2">
                                                        {contact.message}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <div className="text-sm text-gray-500">
                                                    <Calendar className="h-4 w-4 inline mr-1" />
                                                    {new Date(contact.created_at).toLocaleDateString()}
                                                </div>
                                                <button className="text-gray-400 hover:text-gray-600">
                                                    <Eye className="h-4 w-4" />
                                                </button>
                                                <button className="text-red-400 hover:text-red-600">
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-center py-12">
                            <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
                            <h3 className="mt-2 text-sm font-medium text-gray-900">No messages found</h3>
                            <p className="mt-1 text-sm text-gray-500">
                                {searchTerm 
                                    ? 'Try adjusting your search criteria.'
                                    : 'No contact messages have been submitted yet.'
                                }
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    )
}
