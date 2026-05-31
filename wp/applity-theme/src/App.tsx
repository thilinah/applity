import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useSettingsStore } from './store/settingsStore';
import Navbar from './components/Layout/Navbar';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import CurriculumPage from './pages/CurriculumPage';
import CoursePage from './pages/CoursePage';
import ModulePage from './pages/ModulePage';
import ModuleChallengePage from './pages/ModuleChallengePage';
import LessonPage from './pages/LessonPage';
import PlaygroundPage from './pages/PlaygroundPage';
import ProfilePage from './pages/ProfilePage';
import ChallengePage from './pages/ChallengePage';
import TrainingPage from './pages/TrainingPage';

export default function App() {
  const { darkMode } = useSettingsStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <BrowserRouter>
      {/* translate="no": in-browser page translators (Chrome auto-translate /
          Google Translate) wrap text nodes in <font> elements, which desyncs
          React's virtual DOM from the real DOM and throws
          "Failed to execute 'insertBefore' on 'Node'" during reconciliation.
          Excluding the React-managed subtree from translation prevents it. */}
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900" translate="no">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/curriculum" element={<ProtectedRoute><CurriculumPage /></ProtectedRoute>} />
          <Route path="/curriculum/:courseId" element={<ProtectedRoute><CoursePage /></ProtectedRoute>} />
          <Route path="/curriculum/:courseId/module/:moduleId" element={<ProtectedRoute><ModulePage /></ProtectedRoute>} />
          <Route path="/curriculum/:courseId/module/:moduleId/challenge/:challengeId" element={<ProtectedRoute><ModuleChallengePage /></ProtectedRoute>} />
          <Route path="/lesson/:moduleId/:lessonId" element={<ProtectedRoute><LessonPage /></ProtectedRoute>} />
          <Route path="/challenges" element={<ProtectedRoute><ChallengePage /></ProtectedRoute>} />
          <Route path="/trainings" element={<ProtectedRoute><TrainingPage /></ProtectedRoute>} />
          <Route path="/playground" element={<ProtectedRoute><PlaygroundPage /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
