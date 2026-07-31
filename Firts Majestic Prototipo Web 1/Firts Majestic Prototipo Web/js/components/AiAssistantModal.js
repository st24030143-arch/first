/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Floating Google Gemini AI Assistant Chat Modal Component
   ========================================================================== */

class AiAssistantModalComponent {
  constructor() {
    this.messages = [
      {
        sender: "ai",
        text: "¡Hola! Soy el **Asistente de Inteligencia Artificial de First Majestic Silver Corp** powered by **Google Gemini**.\n\nTengo acceso directo en tiempo real a la base de datos de contratistas, contratos, seguros, certificaciones DC-3 y accesos a mina.\n\n¿En qué puedo ayudarte hoy?"
      }
    ];
  }

  render() {
    return `
      <!-- Floating Action Button (FAB) -->
      <button class="ai-fab" onclick="window.aiAssistantModalComponent.toggleModal()">
        <i data-lucide="sparkles" style="width: 1.25rem; height: 1.25rem;"></i>
        <span>Asistente IA</span>
      </button>

      <!-- Chat Drawer Modal -->
      <div class="modal-overlay" id="aiAssistantModal" style="align-items: flex-end; justify-content: flex-end; padding: 1.5rem;">
        <div class="modal-content" style="width: 480px; max-height: 650px; border-radius: 1.25rem; display: flex; flex-direction: column; height: 90vh; box-shadow: 0 20px 40px rgba(0,0,0,0.6); border: 1px solid rgba(139, 92, 246, 0.4);">
          
          <!-- Header -->
          <div style="padding: 1rem 1.25rem; background: linear-gradient(135deg, #1e293b, #0f172a); border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; border-radius: 1.25rem 1.25rem 0 0;">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <div style="width: 2.25rem; height: 2.25rem; background: linear-gradient(135deg, #3b82f6, #8b5cf6); border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; color: white;">
                <i data-lucide="bot" style="width: 1.25rem; height: 1.25rem;"></i>
              </div>
              <div>
                <div style="font-weight: 800; font-size: 0.9375rem; color: #ffffff;">Gemini AI Auditor</div>
                <div style="font-size: 0.6875rem; color: #a78bfa; font-weight: 600;">First Majestic Real-time DB Context</div>
              </div>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="window.aiAssistantModalComponent.toggleModal()">&times;</button>
          </div>

          <!-- Messages Container -->
          <div id="aiChatMessages" style="flex-grow: 1; padding: 1.25rem; overflow-y: auto; display: flex; flex-direction: column; gap: 1rem; background: rgba(15, 23, 42, 0.6);">
            ${this.messages.map(msg => this.renderMessageBubble(msg)).join('')}
          </div>

          <!-- Quick Suggestion Pills -->
          <div style="padding: 0.625rem 1rem; background: var(--bg-main); border-t: 1px solid var(--border-color); display: flex; gap: 0.5rem; overflow-x: auto; white-space: nowrap;">
            <button class="btn btn-secondary btn-sm" style="font-size: 0.6875rem;" onclick="window.aiAssistantModalComponent.sendPrompt('¿Qué contratos vencen este mes?')">Contratos por vencer</button>
            <button class="btn btn-secondary btn-sm" style="font-size: 0.6875rem;" onclick="window.aiAssistantModalComponent.sendPrompt('Muéstrame las empresas con seguros vencidos.')">Seguros vencidos</button>
            <button class="btn btn-secondary btn-sm" style="font-size: 0.6875rem;" onclick="window.aiAssistantModalComponent.sendPrompt('Genera un reporte ejecutivo de riesgos.')">Reporte de riesgos</button>
            <button class="btn btn-secondary btn-sm" style="font-size: 0.6875rem;" onclick="window.aiAssistantModalComponent.sendPrompt('¿Qué trabajadores tienen capacitaciones vencidas?')">DC-3 vencidos</button>
          </div>

          <!-- Input Footer -->
          <form onsubmit="window.aiAssistantModalComponent.handleFormSubmit(event)" style="padding: 0.875rem 1rem; background: var(--bg-card); border-top: 1px solid var(--border-color); display: flex; gap: 0.5rem; border-radius: 0 0 1.25rem 1.25rem;">
            <input 
              type="text" 
              id="aiInputText" 
              class="form-input" 
              placeholder="Haz una pregunta sobre contratos, empresas o riesgos..." 
              style="font-size: 0.8125rem; padding: 0.625rem 0.875rem;"
            />
            <button type="submit" class="btn btn-primary btn-sm" style="padding: 0.625rem 1rem;">
              <i data-lucide="send" style="width: 1rem; height: 1rem;"></i>
            </button>
          </form>

        </div>
      </div>
    `;
  }

  renderMessageBubble(msg) {
    const isAi = msg.sender === "ai";
    return `
      <div style="display: flex; justify-content: ${isAi ? 'flex-start' : 'flex-end'};">
        <div style="max-width: 85%; padding: 0.875rem 1rem; border-radius: 1rem; font-size: 0.8125rem; line-height: 1.5; ${isAi ? 'background: var(--bg-card); color: var(--text-main); border: 1px solid var(--border-color); border-bottom-left-radius: 0.25rem;' : 'background: var(--brand-primary); color: #ffffff; border-bottom-right-radius: 0.25rem;'}">
          ${this.formatMarkdown(msg.text)}
        </div>
      </div>
    `;
  }

  formatMarkdown(text) {
    if (!text) return "";
    let html = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code style="background:rgba(0,0,0,0.3); padding:2px 4px; border-radius:4px; font-family:monospace;">$1</code>')
      .replace(/\n\n/g, '<br><br>')
      .replace(/\n/g, '<br>');
    return html;
  }

  toggleModal() {
    const modal = document.getElementById("aiAssistantModal");
    if (modal) {
      modal.classList.toggle("active");
    }
  }

  sendPrompt(promptText) {
    const input = document.getElementById("aiInputText");
    if (input) {
      input.value = promptText;
      this.handleFormSubmit(new Event('submit'));
    }
  }

  async handleFormSubmit(e) {
    e.preventDefault();
    const input = document.getElementById("aiInputText");
    const text = input.value.trim();
    if (!text) return;

    // Add User Message
    this.messages.push({ sender: "user", text: text });
    input.value = "";
    this.updateChatUI();

    // Show Typing Indicator
    this.messages.push({ sender: "ai", text: "⏳ *Analizando base de datos y consultando Google Gemini...*" });
    this.updateChatUI();

    // Fetch response from Gemini Engine
    const responseText = await window.geminiEngine.askQuestion(text);

    // Replace typing indicator with real response
    this.messages.pop();
    this.messages.push({ sender: "ai", text: responseText });
    this.updateChatUI();
  }

  updateChatUI() {
    const chatContainer = document.getElementById("aiChatMessages");
    if (chatContainer) {
      chatContainer.innerHTML = this.messages.map(msg => this.renderMessageBubble(msg)).join('');
      chatContainer.scrollTop = chatContainer.scrollHeight;
      if (window.lucide) window.lucide.createIcons();
    }
  }
}

window.aiAssistantModalComponent = new AiAssistantModalComponent();
