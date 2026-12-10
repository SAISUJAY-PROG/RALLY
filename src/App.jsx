import { useEffect, useState } from 'react';
import { StoreProvider, useStore } from './lib/store.jsx';
import Layout from './components/Layout.jsx';
import { Toasts } from './components/ui.jsx';
import Landing from './pages/Landing.jsx';
import Auth from './pages/Auth.jsx';
import Admin from './pages/Admin.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Schedule from './pages/Schedule.jsx';
import Events from './pages/Events.jsx';
import Members from './pages/Members.jsx';
import Announcements from './pages/Announcements.jsx';
import Profile from './pages/Profile.jsx';
import Reviews from './pages/Reviews.jsx';
import Coaches from './pages/Coaches.jsx';
import Membership from './pages/Membership.jsx';
import Contact from './pages/Contact.jsx';
import { LoginAlertModal } from './components/sections.jsx';

// Member-website pages (members only).
const APP_PAGES = {
  dashboard: Dashboard,
  schedule: Schedule,
  events: Events,
  members: Members,
  announcements: Announcements,
  reviews: Reviews,
  coaches: Coaches,
  plans: Membership,
  contact: Contact,
  profile: Profile,
};

function Router() {
  const { currentUser } = useStore();
  const isAdmin = currentUser?.role === 'admin';
  const [route, setRoute] = useState(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'admin') return 'admin';
    if (hash === 'login') return 'auth';
    return !currentUser ? 'landing' : isAdmin ? 'admin' : 'dashboard';
  });

  // Keep the route sensible when the session changes (login / logout).
  // Admin sessions belong on the Admin webpage, never in the member app;
  // member/visitor sessions never reach admin console sections.
  useEffect(() => {
    if (!currentUser && route !== 'landing' && route !== 'auth' && route !== 'admin') {
      setRoute('landing');
    } else if (isAdmin && route !== 'landing' && route !== 'admin') {
      setRoute('admin');
    }
  }, [currentUser, isAdmin, route]);

  useEffect(() => { window.scrollTo({ top: 0 }); }, [route]);

  const go = (next) => {
    setRoute(next);
    const hash = next === 'landing' ? '' : next === 'auth' ? 'login' : next;
    if (window.location.hash.replace('#', '') !== hash) {
      window.history.replaceState(null, '', hash ? `#${hash}` : window.location.pathname);
    }
  };

  // Direct links: /#admin opens the Admin webpage, /#login the member login.
  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'admin') setRoute('admin');
      else if (hash === 'login') setRoute('auth');
      else if (!hash) setRoute('landing');
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  if (route === 'landing') return <Landing go={go} />;
  if (route === 'admin') return <Admin go={go} />;
  if (isAdmin) return <Admin go={go} />;
  if (!currentUser) return route === 'auth' ? <Auth go={go} /> : <Landing go={go} />;

  const Page = APP_PAGES[route] || Dashboard;
  return (
    <Layout route={APP_PAGES[route] ? route : 'dashboard'} go={go}>
      <Page go={go} />
    </Layout>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Router />
      <LoginAlertModal />
      <Toasts />
    </StoreProvider>
  );
}
