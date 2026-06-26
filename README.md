# REScue Paw

REScue Paw is a comprehensive web application designed to connect citizens, volunteers, NGOs, and veterinarians to support animal welfare. The platform facilitates reporting street pet emergencies, coordinating food donations, and managing pet adoptions.

---

## Core Features

The application provides distinct interfaces and dashboards based on user roles (Citizen, Volunteer, NGO, Vet) and includes the following primary modules:

| Feature | Description |
| :--- | :--- |
| **Emergency Reporting** | Allows users to report animal emergencies, track status, and coordinate rescue efforts. |
| **Role-Based Dashboards** | Customized views for Citizens to track their cases and for Responders to manage incoming queues. |
| **Food Bank & Donations** | A system for citizens to donate pet food and for NGOs/Volunteers to claim and distribute it. |
| **Pet Adoption** | A dedicated portal to list treated animals for adoption and process adoption applications. |
| **AI Chat Assistant** | An integrated Gemini-powered assistant to provide immediate guidance and support. |
| **Multi-Language Support** | Built-in context provider to support localization across the application. |

---

## Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **React & Vite** | Frontend library and build tool for fast rendering and development. |
| **TypeScript** | Strongly typed programming language for better maintainability. |
| **Tailwind CSS** | Utility-first CSS framework for responsive and modern styling. |
| **Firebase** | Backend infrastructure handling Authentication, Firestore database, and Storage. |
| **Google Gemini API** | Powers the intelligent chat assistant for users. |
| **Lucide React** | Icon library used throughout the UI components. |

---

## Database Architecture

The application utilizes Firebase Firestore with specific security rules and schemas to protect user data. [cite_start]The database models an `otps` collection (containing email, otp, expiration, and creation timestamps) and a `users` collection (containing uid, email, and creation timestamps)[cite: 4, 5]. 

### Security Rules
* [cite_start]**OTP Collection:** OTPs are strictly managed and only accessible by the server using a specific secret key[cite: 12, 13].
* [cite_start]**User Collection:** User documents can only be created or modified by the authenticated owner of the document[cite: 14].
* [cite_start]**Admin Access:** Deletion of user records is restricted to authenticated users with admin privileges[cite: 15].
* [cite_start]**Helper Functions:** Custom rules validate authentication status, document ownership, and required payload fields[cite: 6, 7, 8, 9, 10, 11].

---

## Getting Started

### Prerequisites
* Node.js and npm (or yarn/pnpm) installed on your machine.
* A Firebase account with a configured project.
* API keys for Google Gemini and Resend.

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd rescue-paw
   
