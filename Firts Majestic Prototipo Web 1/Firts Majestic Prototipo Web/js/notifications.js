/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Notification Center & Automated Email Alert Engine
   ========================================================================== */

class NotificationEngine {
  constructor() {
    this.checkExpirationsAndTriggerAlerts();
  }

  checkExpirationsAndTriggerAlerts() {
    const data = window.store.data;
    if (!data) return;

    data.contracts.forEach(contract => {
      const days = window.store.calculateDaysRemaining(contract.endDate);
      const company = data.companies.find(c => c.id === contract.companyId);
      const companyName = company ? company.name : "Contratista";

      if (days === 30 || days === 15 || days === 7) {
        this.addNotificationIfNew({
          title: `Alerta Vencimiento Contrato (${days} días)`,
          message: `El contrato ${contract.number} de ${companyName} vence en ${days} días (${contract.endDate}).`,
          severity: days <= 7 ? "danger" : "warning"
        });
      } else if (days < 0 && contract.status !== "Vencido") {
        this.addNotificationIfNew({
          title: `CRÍTICO: Contrato Vencido`,
          message: `El contrato ${contract.number} de ${companyName} ha vencido el ${contract.endDate}.`,
          severity: "danger"
        });
      }
    });

    data.insurances.forEach(ins => {
      const days = window.store.calculateDaysRemaining(ins.endDate);
      const company = data.companies.find(c => c.id === ins.companyId);
      const companyName = company ? company.name : "Contratista";

      if (days < 0 && ins.status !== "Vencido") {
        this.addNotificationIfNew({
          title: `CRÍTICO: Póliza de Seguro Vencida`,
          message: `La póliza ${ins.policyNumber} de ${companyName} venció. Acceso a mina suspendido.`,
          severity: "danger"
        });
      }
    });
  }

  addNotificationIfNew(notif) {
    const exists = window.store.data.notifications.some(n => n.message === notif.message);
    if (!exists) {
      notif.id = "notif-" + Date.now().toString(36);
      notif.timestamp = new Date().toISOString().replace("T", " ").substring(0, 19);
      notif.read = false;
      window.store.data.notifications.unshift(notif);
      window.store.saveData();
    }
  }

  showEmailSimulatorModal(title, recipient, bodyText) {
    const modalHtml = `
      <div class="modal-overlay active" id="emailSimulatorModal">
        <div class="modal-content" style="max-width: 600px;">
          <div style="background: #0f172a; padding: 1.25rem; border-bottom: 1px solid #334155; display: flex; justify-content: space-between; align-items: center; border-radius: 1rem 1rem 0 0;">
            <div style="display: flex; align-items: center; gap: 0.5rem; color: #f59e0b; font-weight: 700;">
              <i data-lucide="mail"></i> Notificación Automática por Correo Electrónico
            </div>
            <button class="btn btn-secondary btn-sm" onclick="document.getElementById('emailSimulatorModal').remove()">&times;</button>
          </div>
          <div style="padding: 1.5rem; background: #ffffff; color: #0f172a; font-family: sans-serif;">
            <div style="border-bottom: 1px solid #e2e8f0; padding-bottom: 1rem; margin-bottom: 1rem; font-size: 0.875rem;">
              <div><strong>De:</strong> alertas-contratistas@firstmajestic.com</div>
              <div><strong>Para:</strong> ${recipient}</div>
              <div><strong>Asunto:</strong> [ALERTA SISTEMA MINERO] ${title}</div>
            </div>
            <div style="background: #f8fafc; border-left: 4px solid #f59e0b; padding: 1rem; margin-bottom: 1rem; font-size: 0.875rem;">
              ${bodyText.replace(/\n/g, '<br>')}
            </div>
            <div style="font-size: 0.75rem; color: #64748b; text-align: center;">
              First Majestic Silver Corp | Departamento de Control de Contratistas & Seguridad Industrial
            </div>
          </div>
          <div style="padding: 1rem; background: #1e293b; border-top: 1px solid #334155; text-align: right; border-radius: 0 0 1rem 1rem;">
            <button class="btn btn-primary btn-sm" onclick="document.getElementById('emailSimulatorModal').remove()">Entendido / Cerrar</button>
          </div>
        </div>
      </div>
    `;

    const div = document.createElement('div');
    div.innerHTML = modalHtml;
    document.body.appendChild(div.firstElementChild);
    if (window.lucide) window.lucide.createIcons();
  }
}

window.notificationEngine = new NotificationEngine();
