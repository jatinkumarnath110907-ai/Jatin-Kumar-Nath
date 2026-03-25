import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { GraduationCap, Ticket, BookOpen, Mail } from 'lucide-react';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const handleLanguageChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <GraduationCap className="text-primary" size={28} />
        {t('app_name')}
      </Link>

      <div className="nav-links">
        <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
           {t('home')}
        </Link>
        <Link to="/submit-ticket" className={`nav-link ${location.pathname === '/submit-ticket' ? 'active' : ''}`}>
           {t('submit_ticket')}
        </Link>
        
        <select 
          className="language-selector" 
          onChange={handleLanguageChange} 
          value={i18n.language}
        >
          <option value="en">English</option>
          <option value="es">Español</option>
          <option value="fr">Français</option>
          <option value="zh">中文</option>
        </select>
      </div>
    </nav>
  );
}
