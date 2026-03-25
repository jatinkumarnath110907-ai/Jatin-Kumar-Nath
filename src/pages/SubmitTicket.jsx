import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function SubmitTicket() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ name: '', email: '', issue: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Ticket submitted successfully! We will get back to you soon.');
    setFormData({ name: '', email: '', issue: '' });
  };

  return (
    <div className="ticket-form-container">
      <h2>{t('ticket_title')}</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>{t('ticket_name')}</label>
          <input 
            type="text" 
            className="form-control" 
            placeholder="John Doe"
            required
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
        </div>
        
        <div className="form-group">
          <label>{t('ticket_email')}</label>
          <input 
            type="email" 
            className="form-control" 
            placeholder="student@university.edu"
            required
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
        </div>
        
        <div className="form-group">
          <label>{t('ticket_issue')}</label>
          <textarea 
            className="form-control" 
            placeholder="Describe your issue here..."
            required
            value={formData.issue}
            onChange={e => setFormData({...formData, issue: e.target.value})}
          ></textarea>
        </div>
        
        <button type="submit" className="btn-primary">
          {t('submit_btn')}
        </button>
      </form>
    </div>
  );
}
