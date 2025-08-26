# Adhyayan - Your Personalized AI Learning Companion

Adhyayan is a modern, AI-powered learning application designed to create personalized educational journeys. It leverages artificial intelligence to generate dynamic learning paths based on a user's specific goals and existing knowledge level, providing a tailored and efficient learning experience.

## ✨ Features

- **Dynamic Learning Path Generation**: The core feature of the application. The AI generates a unique, step-by-step learning path complete with topics and recommended resources.
- **AI-Powered**: Utilizes powerful generative AI models to understand user goals and create relevant, high-quality learning content.
- **Secure User Authentication**: Users can sign up and log in securely to save and track their learning progress. All authentication is handled via Firebase.
- **Feedback System**: A built-in feedback mechanism allows users to share their thoughts, with submissions stored securely in a Firestore database.
- **Responsive Design**: A clean, modern, and intuitive interface that works seamlessly across desktops, tablets, and mobile devices.
- **Built with ShadCN UI**: Leverages the power and aesthetics of ShadCN UI for a polished and professional user experience.

## 🚀 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI**: [React](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Component Library**: [ShadCN UI](https://ui.shadcn.com/)
- **AI/Generative**: [Google's Genkit](https://firebase.google.com/docs/genkit)
- **Backend & Database**: [Firebase](https://firebase.google.com/) (Authentication & Firestore)

## ⚙️ Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- Node.js (v18 or later recommended)
- npm or yarn

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/adhyayan.git
    cd adhyayan
    ```

2.  **Install NPM packages:**
    ```sh
    npm install
    ```

3.  **Set up Environment Variables:**
    Create a `.env.local` file in the root of your project and add your Firebase project configuration. You can get these from the Firebase Console ([Project Settings > General > Your apps > Firebase SDK snippet > Config]).

    ```env
    NEXT_PUBLIC_FIREBASE_API_KEY="YOUR_API_KEY"
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN"
    NEXT_PUBLIC_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID"
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET"
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="YOUR_MESSAGING_SENDER_ID"
    NEXT_PUBLIC_FIREBASE_APP_ID="YOUR_APP_ID"
    ```

### Running the Development Server

Once the installation is complete, you can start the development server:

```sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
# Adhyayan-The-AI-GURU
