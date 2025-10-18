import { Routes, Route, useLocation} from 'react-router-dom';
import Accueil from './Accueil/Accueil.jsx';
import Footer from './Nav-Footer/Footer.jsx';
import Nav from './Nav-Footer/Nav.jsx';
import './App.css';
import LoginOnly from './login-out/LoginOnly.jsx';
import SignIn from './login-out/Singnin.jsx';
import Events from './Events/Events.jsx';
import StartupDetail from './Startups/StartupDetail.jsx';
import Forum from './Forum/Forum.jsx';

function App() {
  const location = useLocation();
  const hideFooter =location.pathname === '/login' || location.pathname ==='resigter'

  return (
    <div>
      <Nav/>
      <div className='app-container'>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/accueil" element={<Accueil />} />
          <Route path="/login" element={<LoginOnly />} />
          <Route path="/register" element={<SignIn />} />
          <Route path="/events" element={<Events />} />
          <Route path="/startup/:id" element={<StartupDetail />} />
          <Route path="/forum" element={<Forum />} />
        </Routes>
        {!hideFooter && <Footer/>}
      </div>
    </div>
  )
}

export default App
