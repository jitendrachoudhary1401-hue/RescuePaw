# 🐾 REScue Paw

> **Empowering Communities to Save, Support, and Shelter Street Animals.**

REScue Paw is a full-stack, responsive web application designed to bridge the gap between citizens, volunteers, NGOs, and veterinarians. From reporting street animal emergencies and coordinating food banks to facilitating pet adoptions, this platform provides a centralized hub for animal welfare.

---

## ✨ Key Features

The application dynamically adapts to four distinct user roles: **CITIZEN**, **VOLUNTEER**, **NGO**, and **VET**.

### 🚨 Emergency Response
* **Report Emergencies:** Citizens can log emergency reports for injured or at-risk street animals[cite: 5].
* **Real-time Status Updates:** Track rescue operations from "Queued" to "Rescued" and "Treated"[cite: 5]. 
* **Responder Dashboard:** NGOs and Volunteers get a dedicated dashboard to accept, update, or decline incoming cases[cite: 5].

### 🍲 Food Bank & Donations
* **Donate Food:** Citizens can pledge food donations through a dedicated portal[cite: 5].
* **Claim Donations:** Volunteers and NGOs can view available donations and claim them for local distribution[cite: 5].

### 🏡 Pet Adoption
* **Adoption Listings:** Treated animals can be transitioned directly from the emergency queue to the adoption portal[cite: 5].
* **Adoption Applications:** Users can view pet profiles (including details like breed, health status, and adoption fee) and submit adoption requests[cite: 5].

### 🤖 AI Support & Localization
* **Chat Assistant:** An integrated Gemini-powered AI chat assistant provides instant help and guidance[cite: 5].
* **Multi-Language:** Built-in `LanguageProvider` ensures accessibility across different languages[cite: 5].
* **Offline/Demo Fallbacks:** Robust local storage mechanisms allow the app to function in a demo state even without an active network connection[cite: 5].

---

## 🛠️ Tech Stack & Architecture

### Frontend
* **React & Vite:** Fast, modern rendering and build tooling[cite: 9, 10].
* **Tailwind CSS:** Utility-first styling with custom theme colors (Emerald & Amber) defined in the root stylesheet[cite: 9].
* **React Router:** Handles complex routing, protected routes, and role-based navigation[cite: 5].
* **Lucide React:** Beautiful, consistent iconography.

### Backend & Database (Firebase)
* **Authentication:** Seamless user login and registration[cite: 5].
* **Firestore:** Real-time NoSQL database.

---

## 📂 Core Project Files

The repository is structured around several critical configuration and entry files:

| File Name | Description |
| :--- | :--- |
| **`index.html`** | The main HTML entry point that loads custom fonts (Plus Jakarta Sans), Tailwind CSS, and custom animations[cite: 9]. |
| **`index.tsx`** | The React DOM rendering root that bootstraps the application within StrictMode[cite: 10]. |
| **`App.tsx`** | The core application router and state manager, handling Firebase Auth listeners, local storage fallbacks, and layout rendering[cite: 5]. |
| **`firestore.rules`** | Security definitions ensuring OTPs are only accessible via a server secret, and user documents are protected by owner/admin privileges. |
| **`firebase-blueprint.json`** | Defines the data schema, explicitly outlining the structure for `otps` and `users` collections[cite: 7]. |
| **`firebase-applet-config.json`** | Stores the Firebase client initialization credentials (Project ID, Auth Domain, API Key)[cite: 6]. |
| **`.gitignore`** | Keeps the repository clean by excluding `node_modules`, `dist` builds, standard log files, and editor caches like `.vscode`[cite: 4]. |

---

## 🚀 Getting Started

Follow these steps to set up the development environment locally.

### 1. Prerequisites
Ensure you have Node.js and a package manager (npm, yarn, or pnpm) installed. 

### 2. Clone and Install
```bash
git clone [https://github.com/your-username/rescue-paw.git](https://github.com/your-username/rescue-paw.git)
cd rescue-paw
npm install
3. Environment Configuration
The project relies on strict environment variable management for API keys and database credentials. You will interact with the following files:
.env.example: Use this as your template. It outlines required keys like the GEMINI_API_KEY.  
.env: Create this file to store your primary environment variables, including API_KEY, GEMINI_API_KEY, and standard Vite Firebase configurations (VITE_FIREBASE_API_KEY, VITE_FIREBASE_PROJECT_ID, etc.).
.env.local: Use this for local-only secrets that should never be pushed to version control, such as your RESEND_API_KEY (for OTP emails) and FIREBASE_SERVICE_ACCOUNT_BASE64.
4. Run the Development Server
Bash
npm run dev
The application will boot up at your local Vite port with the splash screen sequence enabled
🛡️ Data Security & Privacy
Data integrity is handled strictly via Firestore security protocols:
OTP Verification: The /otps/{otpId} documents require a specific _serverSecret matching "ai-studio-secret-key" to be read or created.
User Profiles: The /users/{userId} path ensures users can only read authenticated data and can only create/update documents that match their own uid. 
Admins can perform bulk deletions[cite: 8].  
Privacy Mode: Users can opt to run the app in "Private Mode," which disables local storage caching of reports and donations[cite: 5].
Built with ❤️ for animals.
