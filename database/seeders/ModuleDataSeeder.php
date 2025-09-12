<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Slide;
use App\Models\Partner;
use App\Models\Gallery;
use App\Models\Testimonial;
use App\Models\Team;

class ModuleDataSeeder extends Seeder
{
    public function run()
    {
        // Create Slides
        Slide::create([
            'title' => 'Transform Your Business with Technology',
            'description' => 'We help businesses leverage cutting-edge technology to drive growth and innovation.',
            'image' => 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
            'button_text' => 'Get Started',
            'button_url' => '/contact',
            'is_active' => true,
            'is_published' => true,
            'sort_order' => 1,
        ]);

        Slide::create([
            'title' => 'Expert IT Solutions & Support',
            'description' => 'From Odoo ERP to biometric devices, we provide comprehensive IT solutions.',
            'image' => 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2025&q=80',
            'button_text' => 'Our Services',
            'button_url' => '/services',
            'is_active' => true,
            'is_published' => true,
            'sort_order' => 2,
        ]);

        Slide::create([
            'title' => 'Innovative Digital Solutions',
            'description' => 'Custom software development and digital transformation services tailored to your business needs.',
            'image' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80',
            'button_text' => 'View Portfolio',
            'button_url' => '/portfolio',
            'is_active' => true,
            'is_published' => true,
            'sort_order' => 3,
        ]);

        Slide::create([
            'title' => '24/7 Technical Support',
            'description' => 'Round-the-clock technical support and maintenance services to keep your systems running smoothly.',
            'image' => 'https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
            'button_text' => 'Contact Us',
            'button_url' => '/contact',
            'is_active' => true,
            'is_published' => true,
            'sort_order' => 4,
        ]);

        // Create Partners
        Partner::create([
            'name' => 'Microsoft',
            'logo' => 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
            'website' => 'https://microsoft.com',
            'description' => 'Technology partnership for cloud solutions and enterprise software.',
            'is_active' => true,
            'sort_order' => 1,
        ]);

        Partner::create([
            'name' => 'Google Cloud',
            'logo' => 'https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg',
            'website' => 'https://cloud.google.com',
            'description' => 'Cloud infrastructure and AI solutions partnership.',
            'is_active' => true,
            'sort_order' => 2,
        ]);

        Partner::create([
            'name' => 'Odoo',
            'logo' => 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Odoo_logo.svg',
            'website' => 'https://odoo.com',
            'description' => 'ERP and business management software solutions.',
            'is_active' => true,
            'sort_order' => 3,
        ]);

        // Create Gallery Items with placeholder images
        Gallery::create([
            'title' => 'Odoo ERP Implementation',
            'description' => 'Complete ERP system implementation for a manufacturing company.',
            'images' => [
                'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
                'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80',
                'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
            ],
            'category' => 'ERP Solutions',
            'is_featured' => true,
            'is_active' => true,
            'sort_order' => 1,
        ]);

        Gallery::create([
            'title' => 'Biometric Security System',
            'description' => 'Advanced biometric access control system installation.',
            'images' => [
                'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
                'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
            ],
            'category' => 'Security Solutions',
            'is_featured' => true,
            'is_active' => true,
            'sort_order' => 2,
        ]);

        Gallery::create([
            'title' => 'Digital Marketing Campaign',
            'description' => 'Successful digital marketing campaign that increased sales by 300%.',
            'images' => [
                'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80',
                'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
                'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
                'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80'
            ],
            'category' => 'Digital Marketing',
            'is_featured' => false,
            'is_active' => true,
            'sort_order' => 3,
        ]);

        // Create Testimonials
        Testimonial::create([
            'name' => 'Sarah Johnson',
            'position' => 'CEO',
            'company' => 'TechCorp Solutions',
            'avatar' => 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
            'content' => 'Magool Tech Solutions transformed our business operations with their Odoo ERP implementation. The efficiency gains have been remarkable.',
            'rating' => 5,
            'is_featured' => true,
            'is_active' => true,
            'sort_order' => 1,
        ]);

        Testimonial::create([
            'name' => 'Michael Chen',
            'position' => 'IT Director',
            'company' => 'Global Industries',
            'avatar' => 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
            'content' => 'Their biometric security solutions are top-notch. We feel much more secure with their system in place.',
            'rating' => 5,
            'is_featured' => true,
            'is_active' => true,
            'sort_order' => 2,
        ]);

        Testimonial::create([
            'name' => 'Emily Rodriguez',
            'position' => 'Marketing Manager',
            'company' => 'Digital Ventures',
            'avatar' => 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
            'content' => 'The digital marketing campaign they created for us exceeded all expectations. Highly recommended!',
            'rating' => 5,
            'is_featured' => true,
            'is_active' => true,
            'sort_order' => 3,
        ]);

        // Create Team Members
        Team::create([
            'name' => 'Ahmed Hassan',
            'position' => 'CEO & Founder',
            'bio' => 'Visionary leader with **15+ years** of experience in technology and business strategy. Passionate about driving digital transformation and building innovative solutions that make a real impact.\n\n## Key Focus Areas\n- Strategic planning and execution\n- Team leadership and development\n- Technology innovation\n- Business growth and scaling\n\n*"Success is not just about having great ideas, but about executing them with precision and building teams that can turn vision into reality."*',
            'avatar' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
            'email' => 'ahmed@magooltech.com',
            'phone' => '+1 (555) 123-4567',
            'social_links' => [
                'linkedin' => 'https://linkedin.com/in/ahmedhassan',
                'twitter' => 'https://twitter.com/ahmedhassan'
            ],
            'qualifications' => '## Education\n- **MBA in Technology Management** - Stanford University (2015)\n- **Bachelor of Computer Science** - MIT (2010)\n- **Certified Project Management Professional (PMP)** - Project Management Institute\n\n## Additional Training\n- Executive Leadership Program - Harvard Business School\n- Digital Transformation Strategy - MIT Sloan',
            'certifications' => [
                'PMP - Project Management Professional',
                'AWS Certified Solutions Architect',
                'Google Cloud Professional Architect',
                'Certified Scrum Master (CSM)'
            ],
            'skills' => [
                'Strategic Planning',
                'Team Leadership',
                'Digital Transformation',
                'Business Development',
                'Technology Innovation',
                'Project Management'
            ],
            'experience_years' => 15,
            'department' => 'Executive',
            'location' => 'New York, NY',
            'join_date' => '2019-01-15',
            'achievements' => '## Business Achievements\n- Led the company from **startup to $10M ARR** in 3 years\n- **Featured in Forbes 30 Under 30** (2018)\n- **Speaker at major tech conferences** worldwide\n- Built and scaled teams across **3 continents**\n\n## Recognition & Awards\n- **TechCrunch Disrupt** Startup Battlefield Winner (2019)\n- **Inc. 500** Fastest Growing Companies (2020-2022)\n- **Best CEO** - Tech Startup Awards (2021)\n\n## Speaking Engagements\n- Keynote speaker at **Web Summit** (2022)\n- Panelist at **SXSW** Technology Conference (2021-2023)\n- Guest lecturer at **Stanford Graduate School of Business**',
            'languages' => ['English', 'Arabic', 'French', 'Spanish'],
            'interests' => 'Technology innovation, entrepreneurship, mentoring young professionals, traveling, photography, and playing chess.',
            'is_active' => true,
            'is_featured' => true,
            'sort_order' => 1,
        ]);

        Team::create([
            'name' => 'Fatima Al-Zahra',
            'position' => 'CTO',
            'bio' => 'Technical visionary with expertise in **cloud architecture**, **security systems**, and **emerging technologies**. Leads our engineering team in building scalable, secure, and innovative solutions.\n\n## Technical Expertise\n- Cloud-native architecture design\n- Security-first development practices\n- Machine learning and AI integration\n- DevOps and automation\n\n### Recent Achievements\n- Architected infrastructure serving **1M+ users**\n- Led security initiatives achieving **SOC 2 compliance**\n- Published **15+ research papers** in top-tier conferences\n\n*"Technology should solve real problems and make people\'s lives better, not just be impressive for its own sake."*',
            'avatar' => 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
            'email' => 'fatima@magooltech.com',
            'phone' => '+1 (555) 123-4568',
            'social_links' => [
                'linkedin' => 'https://linkedin.com/in/fatimaalzahra',
                'github' => 'https://github.com/fatimaalzahra'
            ],
            'qualifications' => 'PhD in Computer Science, Carnegie Mellon University\nMaster of Science in Software Engineering, Stanford\nBachelor of Computer Science, UC Berkeley',
            'certifications' => [
                'AWS Certified Solutions Architect Professional',
                'Google Cloud Professional Data Engineer',
                'Certified Information Security Manager (CISM)',
                'Kubernetes Certified Administrator (CKA)'
            ],
            'skills' => [
                'Cloud Architecture',
                'System Design',
                'Security Engineering',
                'DevOps & CI/CD',
                'Machine Learning',
                'Team Leadership'
            ],
            'experience_years' => 12,
            'department' => 'Engineering',
            'location' => 'San Francisco, CA',
            'join_date' => '2019-03-01',
            'achievements' => 'Architected cloud infrastructure serving 1M+ users\nLed security initiatives achieving SOC 2 compliance\nPublished 15+ research papers in top-tier conferences\nMentored 50+ engineers in career development',
            'languages' => ['English', 'Arabic', 'Python', 'JavaScript'],
            'interests' => 'Open source contributions, AI research, hiking, classical music, and mentoring women in tech.',
            'is_active' => true,
            'is_featured' => true,
            'sort_order' => 2,
        ]);

        Team::create([
            'name' => 'Omar Khalil',
            'position' => 'Lead Developer',
            'bio' => 'Full-stack developer with extensive experience in **Odoo development** and **custom ERP solutions**. Passionate about creating efficient, scalable applications that solve real business problems.\n\n## Development Focus\n- **Python & Django** development\n- **Odoo** module customization\n- **API integration** and microservices\n- **Database optimization** and performance tuning\n\n### Key Projects\n- Developed **20+ custom Odoo modules**\n- Led integration projects for **Fortune 500 clients**\n- Contributed to **open-source Odoo community**\n- Mentored **junior developers** and conducted technical training\n\n*"Good code is not just about making it work, but making it maintainable, scalable, and a joy to work with."*',
            'avatar' => 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
            'email' => 'omar@magooltech.com',
            'phone' => '+1 (555) 123-4569',
            'social_links' => [
                'linkedin' => 'https://linkedin.com/in/omarkhalil',
                'github' => 'https://github.com/omarkhalil'
            ],
            'qualifications' => 'Bachelor of Computer Science, University of Toronto\nOdoo Certified Developer\nAdvanced Python Programming Certification',
            'certifications' => [
                'Odoo Certified Developer',
                'AWS Certified Developer Associate',
                'Python Institute PCAP',
                'Docker Certified Associate'
            ],
            'skills' => [
                'Python & Django',
                'Odoo Development',
                'JavaScript & React',
                'PostgreSQL',
                'API Development',
                'System Integration'
            ],
            'experience_years' => 8,
            'department' => 'Engineering',
            'location' => 'Toronto, Canada',
            'join_date' => '2020-06-15',
            'achievements' => 'Developed 20+ custom Odoo modules\nLed integration projects for Fortune 500 clients\nContributed to open-source Odoo community\nMentored junior developers and conducted technical training',
            'languages' => ['English', 'Arabic', 'French'],
            'interests' => 'Open source development, photography, soccer, cooking, and exploring new technologies.',
            'is_active' => true,
            'is_featured' => false,
            'sort_order' => 3,
        ]);
    }
}