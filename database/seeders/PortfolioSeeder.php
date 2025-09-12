<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Portfolio;

class PortfolioSeeder extends Seeder
{
    public function run(): void
    {
        $portfolios = [
            [
                'title' => 'Manufacturing Company ERP Implementation',
                'content' => 'Complete Odoo implementation for a mid-size manufacturing company, resulting in 40% efficiency improvement and streamlined operations. This project involved custom module development, data migration, and comprehensive training for the client team.',
                'client_name' => 'TechManufacturing Inc.',
                'images' => ['https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'],
                'status' => 'published',
                'is_featured' => true,
            ],
            [
                'title' => 'E-commerce Digital Marketing Campaign',
                'content' => 'Strategic digital marketing campaign that increased online sales by 150% within 6 months through targeted SEO and PPC strategies. The campaign included social media management, content creation, and conversion optimization.',
                'client_name' => 'FashionForward Store',
                'images' => ['https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'],
                'status' => 'published',
                'is_featured' => true,
            ],
            [
                'title' => 'Educational Institution Security System',
                'content' => 'Biometric access control system implementation for enhanced security and attendance management across multiple campuses. The system includes facial recognition, fingerprint scanning, and real-time monitoring capabilities.',
                'client_name' => 'Metro University',
                'images' => ['https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'],
                'status' => 'published',
                'is_featured' => true,
            ],
            [
                'title' => 'Healthcare Management System',
                'content' => 'Custom healthcare management solution with patient records, appointment scheduling, and billing integration. The system streamlines operations and improves patient care through digital transformation.',
                'client_name' => 'City Medical Center',
                'images' => ['https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'],
                'status' => 'published',
                'is_featured' => true,
            ]
        ];

        foreach ($portfolios as $portfolio) {
            Portfolio::create($portfolio);
        }
    }
}
