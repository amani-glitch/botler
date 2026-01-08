const STYLE_ID = 'botler-digitalhawk-chatbot-style-override';
const STYLE_CONTENT = `
  #digitalhawk-chatbot-container,
  #digitalhawk-chatbot-container * {
    color: #111827 !important;
    fill: #111827 !important;
    stroke: #111827 !important;
    opacity: 1 !important;
    text-shadow: none !important;
    mix-blend-mode: normal !important;
    filter: none !important;
  }
  #digitalhawk-chatbot-container .digitalhawk-chatbot-message,
  #digitalhawk-chatbot-container .chatbot-bubble,
  #digitalhawk-chatbot-container .digitalhawk-chatbot-bubble,
  #digitalhawk-chatbot-container [class*="bubble"],
  #digitalhawk-chatbot-container [class*="Bubble"],
  #digitalhawk-chatbot-container [class*="message"],
  #digitalhawk-chatbot-container [class*="Message"] {
    background: #f4f4f5 !important;
    border: 1px solid rgba(17, 24, 39, 0.08) !important;
    border-radius: 18px !important;
    box-shadow: none !important;
    color: #111827 !important;
    transition: none !important;
    filter: none !important;
    opacity: 1 !important;
    mix-blend-mode: normal !important;
  }
  #digitalhawk-chatbot-container .digitalhawk-chatbot-message[data-origin="user"],
  #digitalhawk-chatbot-container .digitalhawk-chatbot-message.user,
  #digitalhawk-chatbot-container .digitalhawk-chatbot-message--user,
  #digitalhawk-chatbot-container .digitalhawk-chatbot-message--self,
  #digitalhawk-chatbot-container [class*="user"],
  #digitalhawk-chatbot-container [data-origin="user"] {
    background: #e0edff !important;
    border-color: rgba(59, 130, 246, 0.25) !important;
    color: #0f1f4b !important;
  }
  #digitalhawk-chatbot-container .digitalhawk-chatbot-message:hover,
  #digitalhawk-chatbot-container [class*="bubble"]:hover,
  #digitalhawk-chatbot-container [class*="Bubble"]:hover,
  #digitalhawk-chatbot-container [class*="message"]:hover,
  #digitalhawk-chatbot-container [class*="Message"]:hover {
    background: #ebecee !important;
    border-color: rgba(17, 24, 39, 0.12) !important;
    color: #111827 !important;
    opacity: 1 !important;
    filter: none !important;
  }
  #digitalhawk-chatbot-container .digitalhawk-chatbot-message[data-origin="user"]:hover,
  #digitalhawk-chatbot-container .digitalhawk-chatbot-message.user:hover,
  #digitalhawk-chatbot-container .digitalhawk-chatbot-message--user:hover,
  #digitalhawk-chatbot-container .digitalhawk-chatbot-message--self:hover,
  #digitalhawk-chatbot-container [class*="user"]:hover,
  #digitalhawk-chatbot-container [data-origin="user"]:hover {
    background: #d6e4ff !important;
    border-color: rgba(59, 130, 246, 0.35) !important;
    color: #0f1f4b !important;
  }
  #digitalhawk-chatbot-container .digitalhawk-chatbot-quick-reply,
  #digitalhawk-chatbot-container [class*="quick-reply"],
  #digitalhawk-chatbot-container [class*="QuickReply"] {
    background: #f4f4f5 !important;
    border: 1px solid rgba(17, 24, 39, 0.08) !important;
    color: #0f172a !important;
    box-shadow: none !important;
    opacity: 1 !important;
    filter: none !important;
    mix-blend-mode: normal !important;
    transition: none !important;
  }
  #digitalhawk-chatbot-container .digitalhawk-chatbot-quick-reply:hover,
  #digitalhawk-chatbot-container [class*="quick-reply"]:hover,
  #digitalhawk-chatbot-container [class*="QuickReply"]:hover {
    background: #ebecee !important;
    border-color: rgba(17, 24, 39, 0.12) !important;
    color: #0f172a !important;
  }
`.trim();

const ensureStyleElement = () => {
  if (typeof document === 'undefined') {
    return null;
  }

  let style = document.getElementById(STYLE_ID);
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = STYLE_CONTENT;
    document.head.appendChild(style);
  }

  return style;
};

export const initializeChatbotStyleOverrides = () => {
  ensureStyleElement();
};
