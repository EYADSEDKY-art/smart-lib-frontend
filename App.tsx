import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { BookSwiper } from './components/BookSwiper';
import { FeaturesSection } from './components/FeaturesSection';
import { BrowseSection } from './components/BrowseSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { LoginPage } from './components/LoginPage';
import { SignupPage } from './components/SignupPage';
import { ForgotPasswordPage } from './components/ForgotPasswordPage';

type AuthView = 'login' | 'signup' | 'forgot-password' | null;

function AppContent() {
  const [activeSection, setActiveSection] = useState<'browse' | 'swipe'>('browse');
  const [authView, setAuthView] = useState<AuthView>(null);

  if (authView === 'login') {
    return (
      <LoginPage
        onSwitchToSignup={() => setAuthView('signup')}
        onSwitchToForgotPassword={() => setAuthView('forgot-password')}
        onClose={() => setAuthView(null)}
      />
    );
  }

  if (authView === 'signup') {
    return (
      <SignupPage
        onSwitchToLogin={() => setAuthView('login')}
        onClose={() => setAuthView(null)}
      />
    );
  }

  if (authView === 'forgot-password') {
    return (
      <ForgotPasswordPage
        onBackToLogin={() => setAuthView('login')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Header onLoginClick={() => setAuthView('login')} />
      <HeroSection onStartClick={() => setActiveSection('swipe')} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setActiveSection('browse')}
            className={`px-6 py-3 rounded-lg transition-colors ${
              activeSection === 'browse'
                ? 'bg-blue-500 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            التصفح التقليدي
          </button>
          <button
            onClick={() => setActiveSection('swipe')}
            className={`px-6 py-3 rounded-lg transition-colors ${
              activeSection === 'swipe'
                ? 'bg-blue-500 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            اكتشف الكتب (السحب)
          </button>
        </div>

        {activeSection === 'browse' ? <BrowseSection /> : <BookSwiper />}
      </div>

      <FeaturesSection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
