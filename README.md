🦩 Flamingos CRM: Full-Stack Client Management System

Welcome to the repository for the Flamingos Windows Client Relationship Management (CRM) platform.

This application is built to manage services, clients, and quotes for a service-based business, using a modern TALL-stack-adjacent setup: Laravel, Inertia.js, and React.js.

🚀 Tech Stack

This project is a single-page application (SPA) driven by a powerful stack:

Backend: Laravel (PHP)

Database: Configured via Laravel (assumes MySQL or PostgreSQL)

Routing/Adapter: Inertia.js for seamless connection between Laravel (views/routing) and React (frontend logic).

Frontend: React.js (including JSX components like the FlamingosWindows dashboard).

Styling: Tailwind CSS for utility-first, responsive design.

🛠️ Local Installation & Setup

To get this CRM running on your local machine, you need PHP, Composer, Node.js, and a database client (like MySQL).

1. Backend Setup (Laravel)

Clone the repository:

git clone [YOUR_REPO_URL]
cd flamingos-windows


Install PHP Dependencies:

composer install


Configure Environment:

Duplicate the example environment file and create your configuration:

cp .env.example .env


Generate a secure application key:

php artisan key:generate


Edit the .env file to configure your database connection (DB_CONNECTION, DB_DATABASE, DB_USERNAME, DB_PASSWORD).

Run Database Migrations:

php artisan migrate


2. Frontend Setup (React & Inertia)

Install Node Dependencies:

npm install  # or yarn install


Compile Assets:

This command builds the React components and compiles the Tailwind CSS into a single application file used by Inertia/Laravel.

npm run dev  # For development mode
# or
npm run watch # For continuous compiling during development


3. Start the Application

Once the backend dependencies are installed and the frontend assets are compiled, start the Laravel local server:

php artisan serve


The application should now be accessible at http://127.0.0.1:8000 (or similar).

🦩 Core Features

Client Management: Track contact information, service history, and communication logs.

Quoting Engine: Generate, track, and send service quotes.

Service Scheduling: Integrated calendar view (future implementation).

Responsive UI: Built with Tailwind CSS and React for optimal use on desktop and mobile devices.
