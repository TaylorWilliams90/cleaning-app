import { Link, Head } from '@inertiajs/react';
import { ArrowRight, ChevronRight } from 'lucide-react';

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    // Determine the user's current status and set the appropriate primary link
    const primaryLink = auth.user 
        ? (auth.user.is_admin ? route('admin.quotes.index') : route('dashboard'))
        : route('register');
    
    const primaryLinkText = auth.user 
        ? (auth.user.is_admin ? 'Go to Admin Dashboard' : 'Go to Dashboard')
        : 'Get a Quote';

    return (
        <>
            <Head title="Flamingos Windows - Sparkling Clean Services" />
            <div className="bg-white font-sans text-dark-gray min-h-screen flex flex-col">
                <header className="bg-white border-b border-light-pink shadow-pink-glow sticky top-0 z-10">
                    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                        <Link href="/" className="text-3xl font-extrabold flex items-center space-x-2">
                            <span class="text-4xl">🦩</span>
                            <span class="text-dark-gray">Flamingos</span>
                            <span class="text-flamingo-pink">Windows</span>
                        </Link>
                        <nav className="hidden md:flex space-x-8 text-lg font-medium">
                            <a href="#services" className="text-gray-800 hover:text-rose-600 transition duration-300">Services</a>
                            <a href="#" className="text-gray-800 hover:text-rose-600 transition duration-300">About</a>
                            <a href="#" className="text-gray-800 hover:text-rose-600 transition duration-300">Contact</a>
                        </nav>
                        {auth.user ? (
                            <Link
                                href={primaryLink}
                                className="px-8 py-3 bg-gray-800 text-white text-xl font-semibold rounded-full shadow-lg hover:bg-gray-700 transition duration-300">
                                Account
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="px-8 py-3 bg-gray-800 text-white text-xl font-semibold rounded-full shadow-lg hover:bg-gray-700 transition duration-300">
                                    Log in
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="inline-block px-10 py-4 bg-flamingo-pink text-white text-xl font-bold rounded-full shadow-2xl shadow-flamingo-pink/50 hover:bg-pink-600 transition duration-300 transform hover:scale-105">
                                    Get a Quote
                                </Link>
                            </>
                        )}
                    </div>
                   
                </header>

                <main class="flex-grow">
                  
                    <section class="bg-light-pink/50 py-20 text-center">
                        <div class="max-w-5xl mx-auto px-4">
                            <h1 class="text-6xl sm:text-7xl font-extrabold text-dark-gray mb-4 leading-tight text-shadow">
                                Crystal Clear Views, <span class="text-flamingo-pink">Every Time.</span>
                            </h1>
                            <p class="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
                                We bring the highest level of care and detail to your property, ensuring every pane, surface, and gutter sparkles.
                            </p>
                            <a href="#services" class="inline-block px-10 py-4 bg-flamingo-pink text-white text-xl font-bold rounded-full shadow-2xl shadow-flamingo-pink/50 hover:bg-pink-600 transition duration-300 transform hover:scale-105">
                                Explore Our Services 🦩
                            </a>
                        </div>
                    </section>

                    
                    <section id="services" class="py-20 bg-white">
                        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <h2 class="text-4xl font-bold text-center text-dark-gray mb-12">
                                Our Premium Service Menu
                            </h2>

                            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                                
                                <div class="bg-light-pink p-8 rounded-xl shadow-lg border-b-4 border-flamingo-pink hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
                                    <div class="text-5xl mb-4 text-flamingo-pink">✨</div>
                                    <h3 class="text-2xl font-semibold mb-2 text-dark-gray">1. Sparkling Window Cleaning</h3>
                                    <p class="text-gray-600">
                                        Residential and Commercial interior/exterior window cleaning, including hard water stain removal and protective treatments.
                                    </p>
                                    <a href="#" class="mt-4 inline-block text-flamingo-pink font-medium hover:underline">View Details →</a>
                                </div>

                                
                                <div class="bg-light-pink p-8 rounded-xl shadow-lg border-b-4 border-flamingo-pink hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
                                    <div class="text-5xl mb-4 text-flamingo-pink">🪟</div>
                                    <h3 class="text-2xl font-semibold mb-2 text-dark-gray">2. Deep Track & Screen Care</h3>
                                    <p class="text-gray-600">
                                        Detailed cleaning of sills, frames, and deep window tracks. Includes screen washing, conditioning, and repair services.
                                    </p>
                                    <a href="#" class="mt-4 inline-block text-flamingo-pink font-medium hover:underline">View Details →</a>
                                </div>

                                
                                <div class="bg-light-pink p-8 rounded-xl shadow-lg border-b-4 border-flamingo-pink hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
                                    <div class="text-5xl mb-4 text-flamingo-pink">🚿</div>
                                    <h3 class="text-2xl font-semibold mb-2 text-dark-gray">3. Pressure Washing</h3>
                                    <p class="text-gray-600">
                                        High-pressure cleaning for durable hard surfaces like driveways, walkways, concrete patios, and pool decks.
                                    </p>
                                    <a href="#" class="mt-4 inline-block text-flamingo-pink font-medium hover:underline">View Details →</a>
                                </div>

                                
                                <div class="bg-light-pink p-8 rounded-xl shadow-lg border-b-4 border-flamingo-pink hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
                                    <div class="text-5xl mb-4 text-flamingo-pink">🏠</div>
                                    <h3 class="text-2xl font-semibold mb-2 text-dark-gray">4. Soft Washing</h3>
                                    <p class="text-gray-600">
                                        Low-pressure chemical cleaning for delicate exterior surfaces like siding, stucco, painted wood, and roofing materials.
                                    </p>
                                    <a href="#" class="mt-4 inline-block text-flamingo-pink font-medium hover:underline">View Details →</a>
                                </div>

                                
                                <div class="bg-light-pink p-8 rounded-xl shadow-lg border-b-4 border-flamingo-pink hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
                                    <div class="text-5xl mb-4 text-flamingo-pink">💧</div>
                                    <h3 class="text-2xl font-semibold mb-2 text-dark-gray">5. Gutter Fluff & Flush</h3>
                                    <p class="text-gray-600">
                                        Complete removal of debris from gutters and downspouts, followed by a water flush to ensure proper drainage and protection.
                                    </p>
                                    <a href="#" class="mt-4 inline-block text-flamingo-pink font-medium hover:underline">View Details →</a>
                                </div>

                                
                                <div class="bg-light-pink p-8 rounded-xl shadow-lg border-b-4 border-flamingo-pink hover:shadow-2xl transition duration-300 transform hover:-translate-y-1">
                                    <div class="text-5xl mb-4 text-flamingo-pink">☀️</div>
                                    <h3 class="text-2xl font-semibold mb-2 text-dark-gray">6. Solar Panel Clarity</h3>
                                    <p class="text-gray-600">
                                        Specialized, streak-free cleaning of solar panels to maximize energy production and maintain your system's efficiency.
                                    </p>
                                    <a href="#" class="mt-4 inline-block text-flamingo-pink font-medium hover:underline">View Details →</a>
                                </div>

                            </div>

                            <div class="text-center mt-16">
                                <p class="text-xl text-dark-gray mb-4">Ready to schedule your service?</p>
                                <Link href={route('register')} class="px-8 py-3 bg-dark-gray text-white text-xl font-semibold rounded-full shadow-lg hover:bg-gray-700 transition duration-300">
                                    Request a Free Estimate
                                </Link>
                            </div>
                        </div>
                    </section>
                </main>

                
                <footer className="bg-gray-800 text-white mt-10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
                        <p>&copy; 2025 Flamingos Windows. All rights reserved.</p>
                        <div className="mt-2 text-sm text-gray-400">
                            Designed By Basement Coding
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}