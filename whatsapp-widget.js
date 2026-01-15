// whatsapp-widget.js
// ============================================
// CONFIGURACIÓN - Cambia estos valores
// ============================================
const WHATSAPP_CONFIG = {
  phoneNumber: "5212345678901", // ⚠️ Tu número de WhatsApp con código de país (sin + ni espacios)
  companyName: "Tu Empresa", // Nombre de tu empresa
  defaultMessage: "¡Hola! Me gustaría obtener más información.",
  headerText: "¡Hola! Somos [Tu Empresa]",
  subHeaderText: "Respuesta típica en minutos",
  chatMessage:
    "¡Hola! 👋<br><br>¿En qué podemos ayudarte hoy?<br><br>Selecciona una opción o escribe tu mensaje:",
  quickReplies: [
    { emoji: "🛍️", text: "Información sobre productos" },
    { emoji: "📦", text: "Ayuda con mi pedido" },
    { emoji: "💬", text: "Consulta general" },
  ],
};

// ============================================
// NO MODIFICAR DEBAJO DE ESTA LÍNEA
// ============================================

(function () {
  "use strict";

  // Inyectar CSS
  const style = document.createElement("style");
  style.textContent = `
        #whatsapp-widget-container * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        #whatsapp-widget-container {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 9999;
            font-family: 'Helvetica Neue', Arial, sans-serif;
        }

        #whatsapp-widget-container .whatsapp-button {
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
            transition: all 0.3s ease;
            border: none;
            position: relative;
        }

        #whatsapp-widget-container .whatsapp-button:hover {
            transform: scale(1.1);
            box-shadow: 0 6px 20px rgba(37, 211, 102, 0.6);
        }

        #whatsapp-widget-container .whatsapp-button svg {
            width: 32px;
            height: 32px;
            fill: white;
        }

        #whatsapp-widget-container .whatsapp-button::before {
            content: '';
            position: absolute;
            width: 100%;
            height: 100%;
            border-radius: 50%;
            background: #25D366;
            animation: wa-pulse 2s infinite;
            opacity: 0.3;
        }

        @keyframes wa-pulse {
            0% {
                transform: scale(1);
                opacity: 0.3;
            }
            50% {
                transform: scale(1.3);
                opacity: 0;
            }
            100% {
                transform: scale(1);
                opacity: 0;
            }
        }

        #whatsapp-widget-container .chat-popup {
            position: absolute;
            bottom: 80px;
            right: 0;
            width: 320px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
            display: none;
            flex-direction: column;
            overflow: hidden;
            animation: wa-slideUp 0.3s ease;
        }

        #whatsapp-widget-container .chat-popup.active {
            display: flex;
        }

        @keyframes wa-slideUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        #whatsapp-widget-container .chat-header {
            background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
            color: white;
            padding: 20px;
            display: flex;
            align-items: center;
            gap: 12px;
        }

        #whatsapp-widget-container .chat-header-avatar {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
        }

        #whatsapp-widget-container .chat-header-info h3 {
            font-size: 16px;
            font-weight: 600;
            margin-bottom: 4px;
        }

        #whatsapp-widget-container .chat-header-info p {
            font-size: 13px;
            opacity: 0.9;
        }

        #whatsapp-widget-container .chat-close {
            margin-left: auto;
            background: none;
            border: none;
            color: white;
            font-size: 24px;
            cursor: pointer;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: background 0.2s;
        }

        #whatsapp-widget-container .chat-close:hover {
            background: rgba(255, 255, 255, 0.2);
        }

        #whatsapp-widget-container .chat-body {
            padding: 20px;
            background: #f0f0f0;
            min-height: 150px;
        }

        #whatsapp-widget-container .chat-message {
            background: white;
            padding: 12px 16px;
            border-radius: 8px;
            font-size: 14px;
            line-height: 1.5;
            color: #333;
            position: relative;
            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
        }

        #whatsapp-widget-container .chat-message::after {
            content: '';
            position: absolute;
            top: 0;
            left: -8px;
            width: 0;
            height: 0;
            border-style: solid;
            border-width: 0 8px 8px 0;
            border-color: transparent white transparent transparent;
        }

        #whatsapp-widget-container .chat-footer {
            padding: 15px;
            background: white;
            border-top: 1px solid #e0e0e0;
        }

        #whatsapp-widget-container .chat-input-group {
            display: flex;
            gap: 10px;
        }

        #whatsapp-widget-container .chat-input {
            flex: 1;
            padding: 12px 16px;
            border: 1px solid #ddd;
            border-radius: 25px;
            font-size: 14px;
            outline: none;
            transition: border-color 0.2s;
        }

        #whatsapp-widget-container .chat-input:focus {
            border-color: #25D366;
        }

        #whatsapp-widget-container .chat-send-btn {
            background: #25D366;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 25px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        #whatsapp-widget-container .chat-send-btn:hover {
            background: #128C7E;
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(37, 211, 102, 0.3);
        }

        #whatsapp-widget-container .quick-replies {
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-top: 15px;
        }

        #whatsapp-widget-container .quick-reply-btn {
            background: white;
            border: 1px solid #25D366;
            color: #25D366;
            padding: 10px 16px;
            border-radius: 20px;
            font-size: 13px;
            cursor: pointer;
            transition: all 0.2s;
            text-align: left;
        }

        #whatsapp-widget-container .quick-reply-btn:hover {
            background: #25D366;
            color: white;
        }

        @media (max-width: 480px) {
            #whatsapp-widget-container .chat-popup {
                width: calc(100vw - 40px);
                right: -10px;
            }
        }
    `;
  document.head.appendChild(style);

  // Crear HTML del widget
  const widgetHTML = `
        <div id="whatsapp-widget-container">
            <button class="whatsapp-button" onclick="WhatsAppWidget.toggleChat()">
                <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 0C7.164 0 0 7.163 0 16c0 2.826.736 5.587 2.133 8.001L.08 31.92l8.165-2.002A15.918 15.918 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.333A13.28 13.28 0 019.12 27.36l-.477-.285-4.948 1.213 1.245-4.826-.312-.493a13.23 13.23 0 01-2.027-7.302c0-7.364 5.97-13.334 13.333-13.334 7.364 0 13.334 5.97 13.334 13.334 0 7.363-5.97 13.333-13.334 13.333zm7.298-9.935c-.4-.2-2.366-1.166-2.733-1.3-.366-.133-.633-.2-.9.2-.266.4-1.033 1.3-1.266 1.566-.234.267-.467.3-.867.1-.4-.2-1.687-.622-3.213-1.983-1.188-1.06-1.99-2.368-2.223-2.768-.233-.4-.025-.616.175-.815.18-.179.4-.467.6-.7.2-.234.267-.4.4-.667.133-.267.067-.5-.033-.7-.1-.2-.9-2.167-1.233-2.967-.325-.78-.656-.674-.9-.687-.233-.012-.5-.015-.767-.015s-.7.1-1.066.5c-.367.4-1.4 1.367-1.4 3.333s1.433 3.867 1.633 4.134c.2.266 2.826 4.315 6.848 6.052.957.413 1.704.66 2.287.845.96.305 1.835.262 2.527.159.77-.115 2.366-.968 2.7-1.902.333-.935.333-1.735.233-1.902-.1-.167-.367-.267-.767-.467z"/>
                </svg>
            </button>

            <div class="chat-popup" id="whatsappChatPopup">
                <div class="chat-header">
                    <div class="chat-header-avatar">👋</div>
                    <div class="chat-header-info">
                        <h3>${WHATSAPP_CONFIG.headerText}</h3>
                        <p>${WHATSAPP_CONFIG.subHeaderText}</p>
                    </div>
                    <button class="chat-close" onclick="WhatsAppWidget.toggleChat()">×</button>
                </div>
                
                <div class="chat-body">
                    <div class="chat-message">${
                      WHATSAPP_CONFIG.chatMessage
                    }</div>
                    
                    <div class="quick-replies">
                        ${WHATSAPP_CONFIG.quickReplies
                          .map(
                            (reply) => `
                            <button class="quick-reply-btn" onclick="WhatsAppWidget.sendQuickReply('${reply.text}')">
                                ${reply.emoji} ${reply.text}
                            </button>
                        `
                          )
                          .join("")}
                    </div>
                </div>
                
                <div class="chat-footer">
                    <div class="chat-input-group">
                        <input 
                            type="text" 
                            class="chat-input" 
                            id="whatsappMessageInput"
                            placeholder="Escribe un mensaje..."
                            onkeypress="WhatsAppWidget.handleKeyPress(event)"
                        >
                        <button class="chat-send-btn" onclick="WhatsAppWidget.sendMessage()">
                            Enviar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

  // Inyectar el widget cuando el DOM esté listo
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      document.body.insertAdjacentHTML("beforeend", widgetHTML);
    });
  } else {
    document.body.insertAdjacentHTML("beforeend", widgetHTML);
  }

  // Funciones del widget
  window.WhatsAppWidget = {
    toggleChat: function () {
      const popup = document.getElementById("whatsappChatPopup");
      popup.classList.toggle("active");
    },

    sendMessage: function () {
      const input = document.getElementById("whatsappMessageInput");
      const message = input.value.trim();

      if (message) {
        this.openWhatsApp(message);
      } else {
        this.openWhatsApp(WHATSAPP_CONFIG.defaultMessage);
      }
    },

    sendQuickReply: function (message) {
      this.openWhatsApp(message);
    },

    openWhatsApp: function (message) {
      const encodedMessage = encodeURIComponent(message);
      const whatsappURL = `https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodedMessage}`;
      window.open(whatsappURL, "_blank");

      setTimeout(() => {
        this.toggleChat();
        const input = document.getElementById("whatsappMessageInput");
        if (input) input.value = "";
      }, 500);
    },

    handleKeyPress: function (event) {
      if (event.key === "Enter") {
        this.sendMessage();
      }
    },
  };
})();
