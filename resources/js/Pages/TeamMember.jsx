import { Head } from '@inertiajs/react'
import Layout from '@/Layouts/Layout'
import { 
    ArrowLeft, 
    Mail, 
    Phone, 
    MapPin, 
    Calendar, 
    Award, 
    GraduationCap, 
    Star, 
    ExternalLink,
    Users,
    Briefcase,
    Globe,
    Heart,
    ChevronRight,
    Edit
} from 'lucide-react'
import { marked } from 'marked'

export default function TeamMember({ member, otherMembers }) {
    const formatDate = (date) => {
        if (!date) return null
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long'
        })
    }

    const getExperienceText = (years) => {
        if (!years) return null
        if (years === 1) return '1 year'
        return `${years} years`
    }

    const renderMarkdown = (text) => {
        if (!text) return ''
        return marked(text, {
            breaks: true,
            gfm: true
        })
    }

    return (
        <Layout>
            <Head title={`${member.name} - Team Member`} />
            
            <div className="min-h-screen bg-gray-50">
                {/* Hero Section */}
                <section className="bg-gradient-to-br from-green-50 via-white to-blue-50 py-20">
                    <div className="container-custom">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-4">
                                <a
                                    href="/about"
                                    className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                                >
                                    <ArrowLeft className="w-5 h-5" />
                                </a>
                                <span className="text-sm text-gray-500">Back to Team</span>
                            </div>
                            <a
                                href={`/admin/team/${member.id}/edit`}
                                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                            >
                                <Edit className="w-4 h-4" />
                                Edit Profile
                            </a>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                            {/* Profile Image */}
                            <div className="lg:col-span-1">
                                <div className="relative">
                                    <div className="aspect-square max-w-md mx-auto lg:mx-0">
                                        {member.avatar ? (
                                            <img
                                                src={member.avatar.startsWith('http') ? member.avatar : `/storage/${member.avatar}`}
                                                alt={member.name}
                                                className="w-full h-full object-cover rounded-2xl shadow-2xl"
                                                onError={(e) => {
                                                    console.log('Image failed to load:', e.target.src)
                                                    e.target.style.display = 'none'
                                                    e.target.nextSibling.style.display = 'flex'
                                                }}
                                                onLoad={() => {
                                                    console.log('Image loaded successfully:', member.avatar)
                                                }}
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-green-400 to-green-600 rounded-2xl shadow-2xl flex items-center justify-center">
                                                <div className="text-center text-white">
                                                    <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                                                        <Users className="w-12 h-12" />
                                                    </div>
                                                    <p className="text-2xl font-bold">{member.name.split(' ').map(n => n[0]).join('')}</p>
                                                </div>
                                            </div>
                                        )}
                                        
                                        {/* Fallback for broken images */}
                                        <div className="hidden w-full h-full bg-gradient-to-br from-green-400 to-green-600 rounded-2xl shadow-2xl items-center justify-center">
                                            <div className="text-center text-white">
                                                <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                                                    <Users className="w-12 h-12" />
                                                </div>
                                                <p className="text-2xl font-bold">{member.name.split(' ').map(n => n[0]).join('')}</p>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Featured Badge */}
                                    {member.is_featured && (
                                        <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                                            <Star className="w-4 h-4" />
                                            Featured
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Profile Info */}
                            <div className="lg:col-span-2">
                                <div className="text-center lg:text-left">
                                    <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                                        {member.name}
                                    </h1>
                                    <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-lg font-medium mb-6">
                                        <Briefcase className="w-5 h-5" />
                                        {member.position}
                                    </div>
                                    
                                    {member.department && (
                                        <p className="text-xl text-gray-600 mb-4">
                                            {member.department}
                                        </p>
                                    )}

                                    {member.bio && (
                                        <div 
                                            className="text-lg text-gray-700 leading-relaxed mb-8 max-w-2xl prose prose-lg prose-gray max-w-none"
                                            dangerouslySetInnerHTML={{ __html: renderMarkdown(member.bio) }}
                                        />
                                    )}

                                    {/* Quick Stats */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                                        {member.experience_years && (
                                            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                                                <div className="flex items-center gap-2 text-green-600 mb-1">
                                                    <Award className="w-5 h-5" />
                                                    <span className="font-medium">Experience</span>
                                                </div>
                                                <p className="text-2xl font-bold text-gray-900">
                                                    {getExperienceText(member.experience_years)}
                                                </p>
                                            </div>
                                        )}
                                        
                                        {member.join_date && (
                                            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                                                <div className="flex items-center gap-2 text-green-600 mb-1">
                                                    <Calendar className="w-5 h-5" />
                                                    <span className="font-medium">Joined</span>
                                                </div>
                                                <p className="text-2xl font-bold text-gray-900">
                                                    {formatDate(member.join_date)}
                                                </p>
                                            </div>
                                        )}
                                        
                                        {member.location && (
                                            <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                                                <div className="flex items-center gap-2 text-green-600 mb-1">
                                                    <MapPin className="w-5 h-5" />
                                                    <span className="font-medium">Location</span>
                                                </div>
                                                <p className="text-lg font-bold text-gray-900">
                                                    {member.location}
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Contact Info */}
                                    <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                                        {member.email && (
                                            <a
                                                href={`mailto:${member.email}`}
                                                className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full font-medium hover:bg-green-700 transition-colors"
                                            >
                                                <Mail className="w-4 h-4" />
                                                Contact
                                            </a>
                                        )}
                                        
                                        {member.phone && (
                                            <a
                                                href={`tel:${member.phone}`}
                                                className="inline-flex items-center gap-2 bg-gray-600 text-white px-6 py-3 rounded-full font-medium hover:bg-gray-700 transition-colors"
                                            >
                                                <Phone className="w-4 h-4" />
                                                Call
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Professional Details */}
                <section className="py-20 bg-white">
                    <div className="container-custom">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            {/* Left Column */}
                            <div className="space-y-12">
                                {/* Qualifications */}
                                {member.qualifications && (
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                            <GraduationCap className="w-6 h-6 text-green-600" />
                                            Education & Qualifications
                                        </h3>
                                        <div className="bg-gray-50 rounded-lg p-6">
                                            <div 
                                                className="text-gray-700 leading-relaxed prose prose-gray max-w-none"
                                                dangerouslySetInnerHTML={{ __html: renderMarkdown(member.qualifications) }}
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Certifications */}
                                {member.certifications && member.certifications.length > 0 && (
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                            <Award className="w-6 h-6 text-green-600" />
                                            Certifications
                                        </h3>
                                        <div className="space-y-3">
                                            {member.certifications.map((cert, index) => (
                                                <div key={index} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                                            <Award className="w-5 h-5 text-green-600" />
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-gray-900">{cert}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Skills */}
                                {member.skills && member.skills.length > 0 && (
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                            <Star className="w-6 h-6 text-green-600" />
                                            Skills & Expertise
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {member.skills.map((skill, index) => (
                                                <span
                                                    key={index}
                                                    className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Right Column */}
                            <div className="space-y-12">
                                {/* Achievements */}
                                {member.achievements && (
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                            <Award className="w-6 h-6 text-green-600" />
                                            Notable Achievements
                                        </h3>
                                        <div className="bg-gray-50 rounded-lg p-6">
                                            <div 
                                                className="text-gray-700 leading-relaxed prose prose-gray max-w-none"
                                                dangerouslySetInnerHTML={{ __html: renderMarkdown(member.achievements) }}
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Languages */}
                                {member.languages && member.languages.length > 0 && (
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                            <Globe className="w-6 h-6 text-green-600" />
                                            Languages
                                        </h3>
                                        <div className="space-y-2">
                                            {member.languages.map((language, index) => (
                                                <div key={index} className="flex items-center gap-2 text-gray-700">
                                                    <ChevronRight className="w-4 h-4 text-green-600" />
                                                    <span>{language}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Interests */}
                                {member.interests && (
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                            <Heart className="w-6 h-6 text-green-600" />
                                            Personal Interests
                                        </h3>
                                        <div className="bg-gray-50 rounded-lg p-6">
                                            <div 
                                                className="text-gray-700 leading-relaxed prose prose-gray max-w-none"
                                                dangerouslySetInnerHTML={{ __html: renderMarkdown(member.interests) }}
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Social Links */}
                                {member.social_links && Object.keys(member.social_links).length > 0 && (
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                            <ExternalLink className="w-6 h-6 text-green-600" />
                                            Connect
                                        </h3>
                                        <div className="flex gap-4">
                                            {Object.entries(member.social_links).map(([platform, url]) => (
                                                <a
                                                    key={platform}
                                                    href={url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="p-3 bg-gray-100 text-gray-600 rounded-lg hover:bg-green-100 hover:text-green-600 transition-colors"
                                                >
                                                    <ExternalLink className="w-5 h-5" />
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Other Team Members */}
                {otherMembers && otherMembers.length > 0 && (
                    <section className="py-20 bg-gray-50">
                        <div className="container-custom">
                            <div className="text-center mb-16">
                                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                                    Meet the Rest of Our Team
                                </h2>
                                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                    Discover more talented professionals who make our team exceptional
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                {otherMembers.map((otherMember) => (
                                    <a
                                        key={otherMember.id}
                                        href={`/team/${otherMember.slug}`}
                                        className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-green-200"
                                    >
                                        <div className="aspect-square relative overflow-hidden">
                                            {otherMember.avatar ? (
                                                <img
                                                    src={otherMember.avatar.startsWith('http') ? otherMember.avatar : `/storage/${otherMember.avatar}`}
                                                    alt={otherMember.name}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                                                    <div className="text-center text-white">
                                                        <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
                                                            <Users className="w-8 h-8" />
                                                        </div>
                                                        <p className="text-sm font-medium">{otherMember.name.split(' ').map(n => n[0]).join('')}</p>
                                                    </div>
                                                </div>
                                            )}
                                            
                                            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-300"></div>
                                        </div>
                                        
                                        <div className="p-6 text-center">
                                            <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-green-600 transition-colors">
                                                {otherMember.name}
                                            </h3>
                                            <p className="text-green-600 font-medium text-sm">
                                                {otherMember.position}
                                            </p>
                                        </div>
                                    </a>
                                ))}
                            </div>

                            <div className="text-center mt-12">
                                <a
                                    href="/about"
                                    className="inline-flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-full font-medium hover:bg-green-700 transition-colors"
                                >
                                    View All Team Members
                                    <ChevronRight className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    </section>
                )}
            </div>
        </Layout>
    )
}
