import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "app_name": "UniHelp AI",
      "home": "Home",
      "knowledge_base": "Knowledge Base",
      "submit_ticket": "Submit Ticket",
      "contact": "Contact",
      "hero_title": "How can we help you today?",
      "hero_subtitle": "Search our knowledge base or chat with our AI assistant in any language.",
      "search_placeholder": "Search for answers...",
      "categories": "Popular Categories",
      "admissions": "Admissions",
      "academics": "Academics",
      "financial_aid": "Financial Aid",
      "campus_life": "Campus Life",
      "chatbot_title": "AI Assistant",
      "chat_welcome": "Hello! How can I assist you with your university journey today?",
      "chat_placeholder": "Type your message...",
      "ticket_title": "Submit a Request",
      "ticket_name": "Your Name",
      "ticket_email": "Student Email",
      "ticket_issue": "Describe your issue",
      "submit_btn": "Submit Request",
      "language": "Language",
      "footer_text": "© 2026 UniHelp AI. All rights reserved."
    }
  },
  es: {
    translation: {
      "app_name": "UniHelp IA",
      "home": "Inicio",
      "knowledge_base": "Base de Conocimientos",
      "submit_ticket": "Enviar Ticket",
      "contact": "Contacto",
      "hero_title": "¿Cómo podemos ayudarte hoy?",
      "hero_subtitle": "Busca en nuestra base de conocimientos o chatea con nuestro asistente virtual en cualquier idioma.",
      "search_placeholder": "Buscar respuestas...",
      "categories": "Categorías Populares",
      "admissions": "Admisiones",
      "academics": "Académico",
      "financial_aid": "Ayuda Financiera",
      "campus_life": "Vida Universitaria",
      "chatbot_title": "Asistente IA",
      "chat_welcome": "¡Hola! ¿Cómo puedo ayudarte con tu trayectoria universitaria hoy?",
      "chat_placeholder": "Escribe tu mensaje...",
      "ticket_title": "Enviar una Solicitud",
      "ticket_name": "Tu Nombre",
      "ticket_email": "Correo de Estudiante",
      "ticket_issue": "Describe tu problema",
      "submit_btn": "Enviar Solicitud",
      "language": "Idioma",
      "footer_text": "© 2026 UniHelp IA. Todos los derechos reservados."
    }
  },
  fr: {
    translation: {
      "app_name": "UniHelp IA",
      "home": "Accueil",
      "knowledge_base": "Base de Connaissance",
      "submit_ticket": "Soumettre un Ticket",
      "contact": "Contact",
      "hero_title": "Comment pouvons-nous vous aider aujourd'hui ?",
      "hero_subtitle": "Recherchez dans notre base de connaissances ou discutez avec notre assistant IA dans n'importe quelle langue.",
      "search_placeholder": "Chercher des réponses...",
      "categories": "Catégories Populaires",
      "admissions": "Admissions",
      "academics": "Scolarité",
      "financial_aid": "Aide Financière",
      "campus_life": "Vie Étudiante",
      "chatbot_title": "Assistant IA",
      "chat_welcome": "Bonjour ! Comment puis-je vous aider aujourd'hui dans votre parcours universitaire ?",
      "chat_placeholder": "Tapez votre message...",
      "ticket_title": "Soumettre une Requête",
      "ticket_name": "Votre Nom",
      "ticket_email": "Email Étudiant",
      "ticket_issue": "Décrivez votre problème",
      "submit_btn": "Soumettre",
      "language": "Langue",
      "footer_text": "© 2026 UniHelp IA. Tous droits réservés."
    }
  },
  zh: {
    translation: {
      "app_name": "大学援助 AI",
      "home": "首页",
      "knowledge_base": "知识库",
      "submit_ticket": "提交工单",
      "contact": "联系我们",
      "hero_title": "今天我们能怎么帮助您？",
      "hero_subtitle": "在我们的知识库中搜索或使用任何语言与我们的AI助手聊天。",
      "search_placeholder": "搜索答案...",
      "categories": "热门分类",
      "admissions": "招生办",
      "academics": "学术事务",
      "financial_aid": "经济援助",
      "campus_life": "校园生活",
      "chatbot_title": "AI 助手",
      "chat_welcome": "您好！今天我能在您的大学生活中给您提供什么帮助？",
      "chat_placeholder": "输入您的消息...",
      "ticket_title": "提交请求",
      "ticket_name": "您的名字",
      "ticket_email": "学生邮箱",
      "ticket_issue": "描述您的问题",
      "submit_btn": "提交请求",
      "language": "语言",
      "footer_text": "© 2026 大学援助 AI。保留所有权利。"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
