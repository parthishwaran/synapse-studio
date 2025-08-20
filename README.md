# Synapse Studio - Human-AI Creative Collaboration Platform

A cutting-edge platform that facilitates seamless collaboration between human creators and AI, featuring real-time emotional analysis and creative feedback.

## 🚀 Features

- **AI-Powered Creative Workspace**: Collaborate with AI on writing, music, and visual projects
- **Emotional Analysis**: Real-time emotional impact analysis of creative works
- **Creative Analytics**: Comprehensive insights into your creative journey
- **Community Feed**: Share and discover amazing human-AI collaborations
- **Multi-Modal Creation**: Support for text, music concepts, and visual art ideas
- **Real-Time Feedback**: Instant AI suggestions and constructive criticism

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Animations**: Framer Motion
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **Charts**: Recharts
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📋 Prerequisites

- Node.js 18+ 
- Firebase project
- npm or yarn

## 🔧 Setup Instructions

### 1. Clone and Install
```bash
git clone <repository-url>
cd synapse-studio
npm install
```

### 2. Firebase Setup
1. Create a new Firebase project at [Firebase Console](https://console.firebase.google.com)
2. Enable Authentication (Email/Password)
3. Create Firestore database
4. Get your Firebase config from Project Settings

### 3. Environment Configuration
1. Copy `.env.example` to `.env`
2. Fill in your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=G-your_measurement_id
```

### 4. Firestore Database Structure

Create these collections in Firestore:

#### Users Collection (`users`)
```javascript
{
  email: string,
  name: string,
  avatar_url?: string,
  creative_focus: string[],
  created_at: timestamp
}
```

#### Projects Collection (`projects`)
```javascript
{
  title: string,
  description: string,
  type: 'writing' | 'music' | 'visual',
  content: string,
  user_id: string,
  created_at: timestamp,
  updated_at: timestamp,
  is_public: boolean,
  emotional_analysis: object,
  collaborators: string[]
}
```

#### Creative Sessions Collection (`creative_sessions`)
```javascript
{
  project_id: string,
  user_id: string,
  duration: number,
  ai_interactions: number,
  words_written?: number,
  revisions_made: number,
  emotional_peaks: number,
  created_at: timestamp
}
```

#### AI Feedback Collection (`ai_feedback`)
```javascript
{
  project_id: string,
  type: 'suggestion' | 'improvement' | 'emotional' | 'technical',
  content: string,
  confidence: number,
  emotional_impact: number,
  timestamp: timestamp
}
```

### 5. Firestore Security Rules

Add these security rules to your Firestore:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Users can read/write their own projects
    match /projects/{projectId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.user_id;
      allow read: if request.auth != null && resource.data.is_public == true;
    }
    
    // Users can read/write their own sessions
    match /creative_sessions/{sessionId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.user_id;
    }
    
    // Users can read/write feedback for their projects
    match /ai_feedback/{feedbackId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### 6. Run the Application

```bash
# Development mode
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 Demo Mode

The app includes a demo mode that works without Firebase configuration. Simply run the app without setting up environment variables to try it out with mock data.

## 🔑 Key Configuration Areas

1. **Firebase Config** (`src/lib/firebase.ts`): Update with your Firebase project details
2. **Environment Variables** (`.env`): Add your API keys and configuration
3. **Firestore Rules**: Set up proper security rules for your database
4. **Authentication**: Configure Firebase Auth providers as needed

## 🚀 Deployment

The app can be deployed to any static hosting service:

- **Vercel**: Connect your GitHub repo for automatic deployments
- **Netlify**: Drag and drop the `dist` folder after building
- **Firebase Hosting**: Use `firebase deploy` after setup

## 📱 Features Overview

- **Authentication**: Secure user registration and login
- **Creative Workspace**: AI-powered writing, music, and visual creation tools
- **Real-time Analysis**: Emotional impact analysis and creative feedback
- **Analytics Dashboard**: Insights into creative patterns and growth
- **Community Features**: Share projects and discover others' work
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

## 🎨 Design System

- **Colors**: Purple/pink gradients with glassmorphism effects
- **Typography**: Modern, readable fonts optimized for creative work
- **Animations**: Smooth transitions and micro-interactions
- **Layout**: Responsive grid system with mobile-first approach

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.