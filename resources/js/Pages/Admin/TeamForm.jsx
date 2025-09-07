import { Head, useForm } from '@inertiajs/react'
import AdminLayout from '@/Layouts/AdminLayout'
import { ArrowLeft, Save, X, Plus, Trash2, Upload, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import MDEditor from '@uiw/react-md-editor'

export default function TeamForm({ team = null }) {
    const isEdit = !!team
    const title = isEdit ? 'Edit Team Member' : 'Create Team Member'
    
    // Debug: Log team data when editing
    if (isEdit && team) {
        console.log('Team data for editing:', team)
        console.log('Join date:', team.join_date)
    }

    // Format date for HTML input (YYYY-MM-DD)
    const formatDateForInput = (dateString) => {
        if (!dateString) return ''
        const date = new Date(dateString)
        return date.toISOString().split('T')[0]
    }

    const [socialLinks, setSocialLinks] = useState(
        team?.social_links || { linkedin: '', twitter: '', github: '', website: '' }
    )
    const [certifications, setCertifications] = useState(
        team?.certifications || []
    )
    const [skills, setSkills] = useState(
        team?.skills || []
    )
    const [languages, setLanguages] = useState(
        team?.languages || []
    )
    const [avatarFile, setAvatarFile] = useState(null)
    const [avatarPreview, setAvatarPreview] = useState(
        team?.avatar ? (team.avatar.startsWith('http') ? team.avatar : `/storage/${team.avatar}`) : ''
    )
    const [showInlineInput, setShowInlineInput] = useState('')
    const [inlineValue, setInlineValue] = useState('')

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: team?.name || '',
        position: team?.position || '',
        bio: team?.bio || '',
        avatar: team?.avatar || '',
        email: team?.email || '',
        phone: team?.phone || '',
        social_links: socialLinks,
        qualifications: team?.qualifications || '',
        certifications: certifications,
        skills: skills,
        experience_years: team?.experience_years || '',
        department: team?.department || '',
        location: team?.location || '',
        join_date: formatDateForInput(team?.join_date),
        achievements: team?.achievements || '',
        languages: languages,
        interests: team?.interests || '',
        is_active: team?.is_active || true,
        is_featured: team?.is_featured || false,
        sort_order: team?.sort_order || 0,
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        
        // If no new file is being uploaded, use regular form data
        if (!avatarFile) {
            // Include existing avatar path when editing
            const formData = { ...data }
            if (isEdit && team?.avatar) {
                formData.avatar = team.avatar
            }
            
            // Ensure array fields are arrays (no JSON stringify needed)
            formData.social_links = formData.social_links || []
            formData.certifications = formData.certifications || []
            formData.skills = formData.skills || []
            formData.languages = formData.languages || []
            
            if (isEdit) {
                put(route('admin.team.update', team.id), formData)
            } else {
                post(route('admin.team.store'), formData)
            }
            return
        }
        
        // Only use FormData when uploading a file
        const formData = new FormData()
        
        // Add all form fields
        Object.keys(data).forEach(key => {
            if (key === 'social_links' || key === 'certifications' || key === 'skills' || key === 'languages') {
                // Send arrays as JSON strings for FormData
                formData.append(key, JSON.stringify(data[key] || []))
            } else if (key === 'avatar' && avatarFile) {
                formData.append('avatar', avatarFile)
            } else if (data[key] !== null && data[key] !== undefined) {
                formData.append(key, data[key])
            }
        })
        
        if (isEdit) {
            put(route('admin.team.update', team.id), {
                data: formData,
                forceFormData: true
            })
        } else {
            post(route('admin.team.store'), {
                data: formData,
                forceFormData: true
            })
        }
    }

    const updateSocialLink = (platform, value) => {
        const updated = { ...socialLinks, [platform]: value }
        setSocialLinks(updated)
        setData('social_links', updated)
    }

    const addSocialLink = () => {
        const platform = prompt('Enter social platform name (e.g., instagram, facebook):')
        if (platform && !socialLinks[platform]) {
            const updated = { ...socialLinks, [platform]: '' }
            setSocialLinks(updated)
            setData('social_links', updated)
        }
    }

    const removeSocialLink = (platform) => {
        const updated = { ...socialLinks }
        delete updated[platform]
        setSocialLinks(updated)
        setData('social_links', updated)
    }


    const showInlineAdd = (type) => {
        setShowInlineInput(type)
        setInlineValue('')
    }

    const addInlineItem = (type) => {
        if (inlineValue.trim()) {
            let array, setArray, dataKey
            
            switch (type) {
                case 'skills':
                    array = skills
                    setArray = setSkills
                    dataKey = 'skills'
                    break
                case 'certifications':
                    array = certifications
                    setArray = setCertifications
                    dataKey = 'certifications'
                    break
                case 'languages':
                    array = languages
                    setArray = setLanguages
                    dataKey = 'languages'
                    break
                default:
                    return
            }
            
            const updated = [...array, inlineValue.trim()]
            setArray(updated)
            setData(dataKey, updated)
            setShowInlineInput('')
            setInlineValue('')
        }
    }

    const cancelInlineAdd = () => {
        setShowInlineInput('')
        setInlineValue('')
    }

    const removeArrayItem = (array, setArray, dataKey, index) => {
        const updated = array.filter((_, i) => i !== index)
        setArray(updated)
        setData(dataKey, updated)
    }

    const updateArrayItem = (array, setArray, dataKey, index, value) => {
        const updated = [...array]
        updated[index] = value
        setArray(updated)
        setData(dataKey, updated)
    }


    const handleAvatarUpload = (event) => {
        const file = event.target.files[0]
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('Please select an image file')
                return
            }
            
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('File size must be less than 5MB')
                return
            }
            
            setAvatarFile(file)
            
            // Create preview URL
            const previewUrl = URL.createObjectURL(file)
            setAvatarPreview(previewUrl)
            
            // Update form data
            setData('avatar', file)
        }
    }

    const removeAvatar = () => {
        setAvatarFile(null)
        setAvatarPreview('')
        setData('avatar', '')
    }

    return (
        <AdminLayout>
            <Head title={title} />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <a
                        href={route('admin.team')}
                        className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </a>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
                        <p className="text-gray-600">
                            {isEdit ? 'Update team member information' : 'Add a new team member'}
                        </p>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-white rounded-lg shadow">
                    <form onSubmit={handleSubmit} className="p-6 space-y-8">
                        {/* Basic Information */}
                        <div className="border-b border-gray-200 pb-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Name */}
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Enter full name"
                                    />
                                    {errors.name && (
                                        <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                                    )}
                                </div>

                                {/* Position */}
                                <div>
                                    <label htmlFor="position" className="block text-sm font-medium text-gray-700 mb-2">
                                        Position *
                                    </label>
                                    <input
                                        type="text"
                                        id="position"
                                        value={data.position}
                                        onChange={(e) => setData('position', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="e.g., CEO, Developer, Designer"
                                    />
                                    {errors.position && (
                                        <p className="mt-1 text-sm text-red-600">{errors.position}</p>
                                    )}
                                </div>

                                {/* Department */}
                                <div>
                                    <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-2">
                                        Department
                                    </label>
                                    <input
                                        type="text"
                                        id="department"
                                        value={data.department}
                                        onChange={(e) => setData('department', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="e.g., Engineering, Marketing, Sales"
                                    />
                                    {errors.department && (
                                        <p className="mt-1 text-sm text-red-600">{errors.department}</p>
                                    )}
                                </div>

                                {/* Location */}
                                <div>
                                    <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                                        Location
                                    </label>
                                    <input
                                        type="text"
                                        id="location"
                                        value={data.location}
                                        onChange={(e) => setData('location', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="e.g., New York, NY"
                                    />
                                    {errors.location && (
                                        <p className="mt-1 text-sm text-red-600">{errors.location}</p>
                                    )}
                                </div>

                                {/* Experience Years */}
                                <div>
                                    <label htmlFor="experience_years" className="block text-sm font-medium text-gray-700 mb-2">
                                        Years of Experience
                                    </label>
                                    <input
                                        type="number"
                                        id="experience_years"
                                        value={data.experience_years}
                                        onChange={(e) => setData('experience_years', parseInt(e.target.value) || '')}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="5"
                                        min="0"
                                    />
                                    {errors.experience_years && (
                                        <p className="mt-1 text-sm text-red-600">{errors.experience_years}</p>
                                    )}
                                </div>

                                {/* Join Date */}
                                <div>
                                    <label htmlFor="join_date" className="block text-sm font-medium text-gray-700 mb-2">
                                        Join Date
                                    </label>
                                    <input
                                        type="date"
                                        id="join_date"
                                        value={data.join_date}
                                        onChange={(e) => setData('join_date', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                    {isEdit && (
                                        <p className="mt-1 text-xs text-gray-500">
                                            Current value: {data.join_date || 'Not set'}
                                        </p>
                                    )}
                                    {errors.join_date && (
                                        <p className="mt-1 text-sm text-red-600">{errors.join_date}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="border-b border-gray-200 pb-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Email */}
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="team@example.com"
                                    />
                                    {errors.email && (
                                        <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                                    )}
                                </div>

                                {/* Phone */}
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                                        Phone
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="+1 (555) 123-4567"
                                    />
                                    {errors.phone && (
                                        <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                                    )}
                                </div>

                                {/* Avatar Upload */}
                                <div className="lg:col-span-2">
                                    <label htmlFor="avatar" className="block text-sm font-medium text-gray-700 mb-2">
                                        Avatar Image
                                    </label>
                                    <div className="flex gap-4">
                                        <input
                                            type="file"
                                            id="avatar"
                                            accept="image/*"
                                            onChange={handleAvatarUpload}
                                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                        />
                                        {avatarPreview && (
                                            <button
                                                type="button"
                                                onClick={removeAvatar}
                                                className="px-4 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 flex items-center gap-2"
                                            >
                                                <X className="w-4 h-4" />
                                                Remove
                                            </button>
                                        )}
                                    </div>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Upload an image file (JPG, PNG, GIF). Max size: 5MB
                                    </p>
                                    {errors.avatar && (
                                        <p className="mt-1 text-sm text-red-600">{errors.avatar}</p>
                                    )}
                                </div>
                            </div>

                            {/* Avatar Preview */}
                            {avatarPreview && (
                                <div className="mt-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Avatar Preview
                                    </label>
                                    <div className="border border-gray-300 rounded-full overflow-hidden w-24 h-24 bg-gray-100">
                                        <img
                                            src={avatarPreview}
                                            alt="Avatar Preview"
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                e.target.style.display = 'none'
                                                e.target.nextSibling.style.display = 'flex'
                                            }}
                                        />
                                        <div className="hidden w-full h-full bg-gray-100 items-center justify-center text-gray-500 text-sm">
                                            <span>Invalid Image</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Markdown Content Sections */}
                        <div className="border-b border-gray-200 pb-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Content (Markdown Supported)</h3>
                            <div className="space-y-6">
                                {/* Bio */}
                                <div>
                                    <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-2">
                                        Bio
                                    </label>
                                    <div className="border border-gray-300 rounded-md overflow-hidden">
                                        <MDEditor
                                            value={data.bio}
                                            onChange={(value) => setData('bio', value || '')}
                                            preview="edit"
                                            hideToolbar={false}
                                            data-color-mode="light"
                                            height={300}
                                        />
                                    </div>
                                    {errors.bio && (
                                        <p className="mt-1 text-sm text-red-600">{errors.bio}</p>
                                    )}
                                </div>

                                {/* Qualifications */}
                                <div>
                                    <label htmlFor="qualifications" className="block text-sm font-medium text-gray-700 mb-2">
                                        Qualifications
                                    </label>
                                    <div className="border border-gray-300 rounded-md overflow-hidden">
                                        <MDEditor
                                            value={data.qualifications}
                                            onChange={(value) => setData('qualifications', value || '')}
                                            preview="edit"
                                            hideToolbar={false}
                                            data-color-mode="light"
                                            height={250}
                                        />
                                    </div>
                                    {errors.qualifications && (
                                        <p className="mt-1 text-sm text-red-600">{errors.qualifications}</p>
                                    )}
                                </div>

                                {/* Achievements */}
                                <div>
                                    <label htmlFor="achievements" className="block text-sm font-medium text-gray-700 mb-2">
                                        Achievements
                                    </label>
                                    <div className="border border-gray-300 rounded-md overflow-hidden">
                                        <MDEditor
                                            value={data.achievements}
                                            onChange={(value) => setData('achievements', value || '')}
                                            preview="edit"
                                            hideToolbar={false}
                                            data-color-mode="light"
                                            height={250}
                                        />
                                    </div>
                                    {errors.achievements && (
                                        <p className="mt-1 text-sm text-red-600">{errors.achievements}</p>
                                    )}
                                </div>

                                {/* Interests */}
                                <div>
                                    <label htmlFor="interests" className="block text-sm font-medium text-gray-700 mb-2">
                                        Interests
                                    </label>
                                    <div className="border border-gray-300 rounded-md overflow-hidden">
                                        <MDEditor
                                            value={data.interests}
                                            onChange={(value) => setData('interests', value || '')}
                                            preview="edit"
                                            hideToolbar={false}
                                            data-color-mode="light"
                                            height={200}
                                        />
                                    </div>
                                    {errors.interests && (
                                        <p className="mt-1 text-sm text-red-600">{errors.interests}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Arrays */}
                        <div className="border-b border-gray-200 pb-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Skills & Certifications</h3>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Skills */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Skills
                                    </label>
                                    <div className="space-y-2">
                                        {skills.map((skill, index) => (
                                            <div key={index} className="flex items-center gap-2">
                                                <input
                                                    type="text"
                                                    value={skill}
                                                    onChange={(e) => updateArrayItem(skills, setSkills, 'skills', index, e.target.value)}
                                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                    placeholder="Enter skill"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => removeArrayItem(skills, setSkills, 'skills', index)}
                                                    className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                        {showInlineInput === 'skills' ? (
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="text"
                                                    value={inlineValue}
                                                    onChange={(e) => setInlineValue(e.target.value)}
                                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                    placeholder="Enter skill name"
                                                    autoFocus
                                                    onKeyPress={(e) => {
                                                        if (e.key === 'Enter') {
                                                            addInlineItem('skills')
                                                        } else if (e.key === 'Escape') {
                                                            cancelInlineAdd()
                                                        }
                                                    }}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => addInlineItem('skills')}
                                                    className="px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm"
                                                >
                                                    Add
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={cancelInlineAdd}
                                                    className="px-3 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 text-sm"
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => showInlineAdd('skills')}
                                                className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm"
                                            >
                                                <Plus className="w-4 h-4" />
                                                Add Skill
                                            </button>
                                        )}
                                    </div>
                                    {errors.skills && (
                                        <p className="mt-1 text-sm text-red-600">{errors.skills}</p>
                                    )}
                                </div>

                                {/* Certifications */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Certifications
                                    </label>
                                    <div className="space-y-2">
                                        {certifications.map((cert, index) => (
                                            <div key={index} className="flex items-center gap-2">
                                                <input
                                                    type="text"
                                                    value={cert}
                                                    onChange={(e) => updateArrayItem(certifications, setCertifications, 'certifications', index, e.target.value)}
                                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                    placeholder="Enter certification"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => removeArrayItem(certifications, setCertifications, 'certifications', index)}
                                                    className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                        {showInlineInput === 'certifications' ? (
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="text"
                                                    value={inlineValue}
                                                    onChange={(e) => setInlineValue(e.target.value)}
                                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                    placeholder="Enter certification name"
                                                    autoFocus
                                                    onKeyPress={(e) => {
                                                        if (e.key === 'Enter') {
                                                            addInlineItem('certifications')
                                                        } else if (e.key === 'Escape') {
                                                            cancelInlineAdd()
                                                        }
                                                    }}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => addInlineItem('certifications')}
                                                    className="px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm"
                                                >
                                                    Add
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={cancelInlineAdd}
                                                    className="px-3 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 text-sm"
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => showInlineAdd('certifications')}
                                                className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm"
                                            >
                                                <Plus className="w-4 h-4" />
                                                Add Certification
                                            </button>
                                        )}
                                    </div>
                                    {errors.certifications && (
                                        <p className="mt-1 text-sm text-red-600">{errors.certifications}</p>
                                    )}
                                </div>

                                {/* Languages */}
                                <div className="lg:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Languages
                                    </label>
                                    <div className="space-y-2">
                                        {languages.map((language, index) => (
                                            <div key={index} className="flex items-center gap-2">
                                                <input
                                                    type="text"
                                                    value={language}
                                                    onChange={(e) => updateArrayItem(languages, setLanguages, 'languages', index, e.target.value)}
                                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                    placeholder="Enter language"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => removeArrayItem(languages, setLanguages, 'languages', index)}
                                                    className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                        {showInlineInput === 'languages' ? (
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="text"
                                                    value={inlineValue}
                                                    onChange={(e) => setInlineValue(e.target.value)}
                                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                    placeholder="Enter language name"
                                                    autoFocus
                                                    onKeyPress={(e) => {
                                                        if (e.key === 'Enter') {
                                                            addInlineItem('languages')
                                                        } else if (e.key === 'Escape') {
                                                            cancelInlineAdd()
                                                        }
                                                    }}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => addInlineItem('languages')}
                                                    className="px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm"
                                                >
                                                    Add
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={cancelInlineAdd}
                                                    className="px-3 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 text-sm"
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => showInlineAdd('languages')}
                                                className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm"
                                            >
                                                <Plus className="w-4 h-4" />
                                                Add Language
                                            </button>
                                        )}
                                    </div>
                                    {errors.languages && (
                                        <p className="mt-1 text-sm text-red-600">{errors.languages}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="border-b border-gray-200 pb-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Social Links</h3>
                            <div className="space-y-3">
                                {Object.entries(socialLinks).map(([platform, url]) => (
                                    <div key={platform} className="flex items-center gap-2">
                                        <input
                                            type="url"
                                            value={url}
                                            onChange={(e) => updateSocialLink(platform, e.target.value)}
                                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder={`${platform} URL`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeSocialLink(platform)}
                                            className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                                <button
                                    type="button"
                                    onClick={addSocialLink}
                                    className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm"
                                >
                                    <Plus className="w-4 h-4" />
                                    Add Social Link
                                </button>
                            </div>
                            {errors.social_links && (
                                <p className="mt-1 text-sm text-red-600">{errors.social_links}</p>
                            )}
                        </div>

                        {/* Settings */}
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Settings</h3>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Sort Order */}
                                <div>
                                    <label htmlFor="sort_order" className="block text-sm font-medium text-gray-700 mb-2">
                                        Sort Order
                                    </label>
                                    <input
                                        type="number"
                                        id="sort_order"
                                        value={data.sort_order}
                                        onChange={(e) => setData('sort_order', parseInt(e.target.value) || 0)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="0"
                                        min="0"
                                    />
                                    {errors.sort_order && (
                                        <p className="mt-1 text-sm text-red-600">{errors.sort_order}</p>
                                    )}
                                </div>

                                {/* Status Options */}
                                <div className="space-y-4">
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            id="is_active"
                                            checked={data.is_active}
                                            onChange={(e) => setData('is_active', e.target.checked)}
                                            className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                                        />
                                        <label htmlFor="is_active" className="ml-2 block text-sm text-gray-900">
                                            Active Team Member
                                        </label>
                                    </div>
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            id="is_featured"
                                            checked={data.is_featured}
                                            onChange={(e) => setData('is_featured', e.target.checked)}
                                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                        />
                                        <label htmlFor="is_featured" className="ml-2 block text-sm text-gray-900">
                                            Featured Team Member
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form Actions */}
                        <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-200">
                            <a
                                href={route('admin.team')}
                                className="btn-secondary flex items-center gap-2"
                            >
                                <X className="w-4 h-4" />
                                Cancel
                            </a>
                            <button
                                type="submit"
                                disabled={processing}
                                className="btn-primary flex items-center gap-2 disabled:opacity-50"
                            >
                                <Save className="w-4 h-4" />
                                {processing ? 'Saving...' : (isEdit ? 'Update' : 'Create')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

        </AdminLayout>
    )
}
