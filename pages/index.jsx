import React from 'react';

function LandingPage() {
  return (
    <div dangerouslySetInnerHTML={{ __html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Automated Social Media Marketing Platform - Master the Art of Social Media Marketing – No Magic Required</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
</head>
<body class="bg-white">
    <!-- Navigation -->
    <nav class="bg-white shadow-lg">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-20">
                <div class="flex items-center">
                    <div class="flex-shrink-0">
                        <h1 class="text-2xl font-bold text-gray-900">Automated Social Media Marketing Platform</h1>
                    </div>
                </div>
                <div class="flex items-center space-x-8">
                    <a href="#about" class="text-gray-700 hover:text-gray-900 font-medium">About</a>
                    <a href="#services" class="text-gray-700 hover:text-gray-900 font-medium">Services</a>
                    <a href="#contact" class="text-gray-700 hover:text-gray-900 font-medium">Contact</a>
                    <button class="bg-gray-900 text-white px-6 py-3 rounded-md hover:bg-gray-800 font-medium">
                        Start Your Free Trial Today
                    </button>
                </div>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div class="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Supercharge Your Startups' Growth with AI-Powered Social Media Marketing
                    </h1>
                    <p class="text-xl text-gray-600 mb-8">
                        Automate, Optimize, and Analyze with Our All-in-One Social Media Marketing Platform – Designed for Startups and Solo Developers
                    </p>
                    <div class="flex flex-col sm:flex-row gap-4">
                        <button class="bg-gray-900 text-white px-8 py-4 rounded-md text-lg font-medium hover:bg-gray-800">
                            Start Your Free Trial Today
                        </button>
                        <button class="border border-gray-300 text-gray-700 px-8 py-4 rounded-md text-lg font-medium hover:bg-gray-50">
                            Learn More
                        </button>
                    </div>
                </div>
                <div class="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
                    <i class="fas fa-chart-line text-6xl text-gray-400"></i>
                </div>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section id="services" class="py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-3xl font-bold text-gray-900 mb-4">Our Services</h2>
                <p class="text-lg text-gray-600">Professional solutions for your business needs</p>
            </div>
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                
                <div class="p-8 bg-white rounded-lg shadow-md border hover:shadow-lg transition duration-300">
                    <div class="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                        <i class="fas fa-briefcase text-2xl text-gray-600"></i>
                    </div>
                    <h3 class="text-xl font-semibold text-gray-900 mb-3">AI-powered ad campaign creation and optimization</h3>
                    <p class="text-gray-600">Leverage the power of our AI to create and optimize impactful ad campaigns that truly resonate with your audience. Save time and achieve better results, no marketing expertise required.</p>
                </div>
                
                <div class="p-8 bg-white rounded-lg shadow-md border hover:shadow-lg transition duration-300">
                    <div class="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                        <i class="fas fa-briefcase text-2xl text-gray-600"></i>
                    </div>
                    <h3 class="text-xl font-semibold text-gray-900 mb-3">Social media content curation and scheduling</h3>
                    <p class="text-gray-600">Never miss a beat with our automated content curation and scheduling tool. Keep your social media channels active and engaging without the usual time commitment.</p>
                </div>
                
                <div class="p-8 bg-white rounded-lg shadow-md border hover:shadow-lg transition duration-300">
                    <div class="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-6">
                        <i class="fas fa-briefcase text-2xl text-gray-600"></i>
                    </div>
                    <h3 class="text-xl font-semibold text-gray-900 mb-3">Conversion tracking and user acquisition analytics</h3>
                    <p class="text-gray-600">Track and understand your user acquisition metrics with our intuitive analytics. Know exactly what works and what doesn’t, and use these insights to increase your conversion rates.</p>
                </div>
                
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="bg-gray-50 py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-2 gap-12 items-center">
                <div class="bg-gray-200 h-80 rounded-lg flex items-center justify-center">
                    <i class="fas fa-users text-6xl text-gray-400"></i>
                </div>
                <div>
                    <h2 class="text-3xl font-bold text-gray-900 mb-6">Why Choose Us?</h2>
                    <div class="space-y-6">
                        
                        <div class="flex items-start">
                            <div class="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                                <i class="fas fa-check text-green-600 text-sm"></i>
                            </div>
                            <p class="text-gray-700 text-lg">A solo founder of a mobile app uses the platform to create targeted ad campaigns, schedule social media content, and track user acquisition metrics, leading to a 30% increase in downloads in the first 3 months.</p>
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonial -->
    <section class="py-20">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <blockquote class="text-2xl text-gray-700 mb-8">
                "As a founder, I understand the struggle of reaching a global audience with limited resources and expertise in social media marketing. That's why I created this platform – to help fellow founders and solo developers overcome this challenge. Our Automated Social Media Marketing Platform is your secret weapon to turn seemingly impossible social media marketing into a manageable and successful component of your business. Together, we can convert views into downloads and grow your startup to new heights."
            </blockquote>
            <p class="text-gray-600 text-lg">CEO & Founder</p>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="bg-gray-900 text-white py-20">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 class="text-3xl font-bold mb-4">Ready to Transform Your Business?</h2>
            <p class="text-xl mb-8 text-gray-300">Get started with a free consultation today</p>
            <button class="bg-white text-gray-900 px-8 py-4 rounded-md text-lg font-medium hover:bg-gray-100">
                Start Your Free Trial Today
            </button>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p>&copy; 2024 Automated Social Media Marketing Platform. All rights reserved.</p>
        </div>
    </footer>
</body>
</html>` }} />
  );
}

export default LandingPage;