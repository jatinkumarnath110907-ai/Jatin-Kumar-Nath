import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

export default function ChatWidget() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  // Initialize welcome message when opened if empty
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMessages([{ sender: 'bot', text: t('chat_welcome') }]);
    }
  }, [isOpen, messages, t]);

  // Translate existing welcome messages if language changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMessages(msgs => msgs.map(m => {
      // Very naive implementation for MVP: check if it's the 1st bot message
      if(m.sender === 'bot' && msgs.indexOf(m) === 0) {
         return { ...m, text: t('chat_welcome') };
      }
      return m;
    }));
  }, [t]);


  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const newMessages = [...messages, { sender: 'user', text: inputValue }];
    setMessages(newMessages);
    setInputValue('');

    // Mock AI response delay
    setTimeout(() => {
      let botReply = "I understand. As an AI assistant, I'm here to help. Could you provide a bit more detail?";
      
      // Simple logic based on current language or keywords
      if (inputValue.toLowerCase().includes('hello') || inputValue.toLowerCase().includes('hi')) {
         botReply = "Hello there! How can I assist you?";
      }

      setMessages([...newMessages, { sender: 'bot', text: botReply }]);
    }, 1000);
  };

  return (
    <div className="chatbot-widget">
      <button 
        className="chatbot-btn" 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Chatbot"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      <div className={`chatbot-window ${isOpen ? 'open' : ''}`}>
        <div className="chat-header">
          <h3><Bot size={20} /> {t('chatbot_title')}</h3>
          <button className="chat-close" onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="chat-body">
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.sender}`}>
              {msg.text}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form className="chat-input" onSubmit={handleSend}>
          <input 
            type="text" 
            placeholder={t('chat_placeholder')}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="chat-submit" disabled={!inputValue.trim()}>
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
