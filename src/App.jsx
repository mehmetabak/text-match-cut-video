import React, { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import MatchCutTool from './pages/MatchCutTool';
import Projects from './pages/Projects';
import Account from './pages/Account';
import Tools from './pages/Tools';
import LegalPage from './pages/LegalPage';
import NotFound from './pages/NotFound';
import Pricing from './pages/Pricing';
import NoConnection from './components/layout/NoConnection';

const VideoEffectTool = lazy(() => import('./pages/VideoEffectTool'));

function App() {
  const user = useAuthStore(state => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (user && typeof window !== 'undefined') {
      const redirectPath = sessionStorage.getItem('redirect_after_login');
      if (redirectPath) {
        sessionStorage.removeItem('redirect_after_login');
        navigate(redirectPath, { replace: true });
      }
    }
  }, [user, navigate]);

  return (
    <>
      <NoConnection />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="tools" element={<Tools />} />
          <Route
            path="effects/:type"
            element={
              <Suspense fallback={<div className="p-8 text-center text-sm text-gray-400">Loading effect...</div>}>
                <VideoEffectTool />
              </Suspense>
            }
          />
          <Route path="match-cut" element={<MatchCutTool />} />
          <Route path="projects" element={<Projects />} />
          <Route path="account" element={<Account />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="terms" element={<LegalPage title="Terms of Service" />} />
          <Route path="privacy" element={<LegalPage title="Privacy Policy" />} />
          <Route path="cookies" element={<LegalPage title="Cookie Policy" />} />
          <Route path="refund" element={<LegalPage title="Refund Policy" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;