import { Head, Link, useForm } from '@inertiajs/react'
import AdminLayout from '@/Layouts/AdminLayout'
import { Plus, Edit, Trash2, Mail, Phone, ExternalLink, Eye, EyeOff } from 'lucide-react'

export default function Team({ teams }) {
    const { delete: destroy } = useForm()

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this team member?')) {
            destroy(route('admin.team.destroy', id))
        }
    }

    return (
        <AdminLayout>
            <Head title="Team Management" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Team Management</h1>
                        <p className="text-gray-600">Manage your team members and their information</p>
                    </div>
                    <Link
                        href={route('admin.team.create')}
                        className="btn-primary flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        Add Team Member
                    </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-gray-900">{teams.length}</div>
                        <div className="text-sm text-gray-600">Total Members</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-green-600">
                            {teams.filter(member => member.is_active).length}
                        </div>
                        <div className="text-sm text-gray-600">Active Members</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow">
                        <div className="text-2xl font-bold text-blue-600">
                            {new Set(teams.map(member => member.position)).size}
                        </div>
                        <div className="text-sm text-gray-600">Unique Positions</div>
                    </div>
                </div>

                {/* Team Grid */}
                <div className="bg-white rounded-lg shadow">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h3 className="text-lg font-medium text-gray-900">Team Members</h3>
                    </div>
                    
                    {teams.length === 0 ? (
                        <div className="p-8 text-center">
                            <div className="text-gray-400 mb-4">
                                <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No team members yet</h3>
                            <p className="text-gray-600 mb-4">Get started by adding your first team member.</p>
                            <Link
                                href={route('admin.team.create')}
                                className="btn-primary"
                            >
                                Add Team Member
                            </Link>
                        </div>
                    ) : (
                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {teams.map((member) => (
                                    <div key={member.id} className="group relative bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                                        {/* Avatar */}
                                        <div className="aspect-square bg-gray-100 relative overflow-hidden">
                                            <img
                                                src={member.avatar ? (member.avatar.startsWith('http') ? member.avatar : `/storage/${member.avatar}`) : '/images/placeholder-avatar.png'}
                                                alt={member.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                onError={(e) => {
                                                    e.target.src = '/images/placeholder-avatar.png'
                                                }}
                                            />
                                            
                                            {/* Status Badge */}
                                            <div className="absolute top-2 right-2">
                                                <span className={`text-xs px-2 py-1 rounded-full ${
                                                    member.is_active 
                                                        ? 'bg-green-500 text-white' 
                                                        : 'bg-gray-500 text-white'
                                                }`}>
                                                    {member.is_active ? 'Active' : 'Inactive'}
                                                </span>
                                            </div>

                                            {/* Actions Overlay */}
                                            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                                <Link
                                                    href={route('admin.team.edit', member.id)}
                                                    className="p-2 bg-white text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(member.id)}
                                                    className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="p-4">
                                            <h4 className="font-medium text-gray-900 mb-1">
                                                {member.name}
                                            </h4>
                                            <p className="text-sm text-blue-600 font-medium mb-2">
                                                {member.position}
                                            </p>
                                            
                                            {member.bio && (
                                                <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                                                    {member.bio}
                                                </p>
                                            )}

                                            {/* Contact Info */}
                                            <div className="space-y-1 mb-3">
                                                {member.email && (
                                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                                        <Mail className="w-4 h-4" />
                                                        <a 
                                                            href={`mailto:${member.email}`}
                                                            className="hover:text-blue-600"
                                                        >
                                                            {member.email}
                                                        </a>
                                                    </div>
                                                )}
                                                {member.phone && (
                                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                                        <Phone className="w-4 h-4" />
                                                        <a 
                                                            href={`tel:${member.phone}`}
                                                            className="hover:text-blue-600"
                                                        >
                                                            {member.phone}
                                                        </a>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Social Links */}
                                            {member.social_links && Object.keys(member.social_links).length > 0 && (
                                                <div className="flex gap-2 mb-3">
                                                    {Object.entries(member.social_links).map(([platform, url]) => (
                                                        <a
                                                            key={platform}
                                                            href={url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                                                        >
                                                            <ExternalLink className="w-4 h-4" />
                                                        </a>
                                                    ))}
                                                </div>
                                            )}

                                            <div className="text-xs text-gray-500">
                                                Order: {member.sort_order}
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
