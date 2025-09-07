<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Service;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            [
                'title' => 'Odoo ERP Implementation & Customization',
                'description' => 'Complete Odoo ERP solutions including implementation, customization, and ongoing support to streamline your business processes.',
                'short_description' => 'Complete Odoo ERP solutions including implementation, customization, and ongoing support.',
                'icon' => 'cogs',
                'features' => [
                    'Custom Module Development',
                    'Data Migration & Integration',
                    'Training & Support',
                    'Workflow Automation'
                ],
                'is_active' => true,
                'sort_order' => 1
            ],
            [
                'title' => 'Digital Marketing Services',
                'description' => 'Strategic digital marketing campaigns including SEO, social media, content marketing, and PPC to boost your online presence.',
                'short_description' => 'Strategic digital marketing campaigns including SEO, social media, and PPC.',
                'icon' => 'chart-line',
                'features' => [
                    'SEO Optimization',
                    'Social Media Marketing',
                    'PPC Campaigns',
                    'Content Marketing'
                ],
                'is_active' => true,
                'sort_order' => 2
            ],
            [
                'title' => 'Biometric Devices & Solutions',
                'description' => 'Advanced biometric security solutions including fingerprint scanners, facial recognition, and access control systems.',
                'short_description' => 'Advanced biometric security solutions including fingerprint scanners and facial recognition.',
                'icon' => 'fingerprint',
                'features' => [
                    'Fingerprint Recognition',
                    'Facial Recognition',
                    'Access Control Systems',
                    'Time & Attendance'
                ],
                'is_active' => true,
                'sort_order' => 3
            ],
            [
                'title' => 'Digital Consulting & Advisory',
                'description' => 'Expert technology consulting to help you make informed decisions about your digital transformation journey.',
                'short_description' => 'Expert technology consulting for digital transformation.',
                'icon' => 'lightbulb',
                'features' => [
                    'Technology Strategy',
                    'Digital Transformation',
                    'IT Infrastructure',
                    'Cloud Migration'
                ],
                'is_active' => true,
                'sort_order' => 4
            ]
        ];

        foreach ($services as $service) {
            Service::create($service);
        }
    }
}
