/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Audit Trail & Compliance Security Log Component
   ========================================================================== */

class AuditComponent {
  render() {
    const data = window.store.data;

    return `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <h1 style="font-size: 1.5rem; font-weight: 800; color: var(--text-main);">Bitácora de Auditoría e Historial de Cambios</h1>
            <p style="color: var(--text-muted); font-size: 0.875rem;">Registro inalterable de acciones, modificaciones, bloqueos e intentos de acceso a mina.</p>
          </div>
          <button class="btn btn-secondary" onclick="window.exportEngine.exportAuditLogs()">
            <i data-lucide="download"></i> Exportar Bitácora a Excel
          </button>
        </div>

        <!-- Audit Table -->
        <div class="table-container">
          <table class="enterprise-table">
            <thead>
              <tr>
                <th>ID Audit</th>
                <th>Fecha y Hora</th>
                <th>Usuario</th>
                <th>Rol</th>
                <th>Módulo</th>
                <th>Acción Registrada</th>
                <th>IP Origen</th>
                <th>Detalles Operativos</th>
              </tr>
            </thead>
            <tbody>
              ${data.auditLogs.map(l => `
                <tr>
                  <td><span style="font-family: monospace; font-size: 0.75rem; color: var(--text-muted);">${l.id}</span></td>
                  <td><span style="font-family: monospace; font-size: 0.75rem;">${l.timestamp}</span></td>
                  <td><strong>${l.user}</strong></td>
                  <td><span style="font-size: 0.75rem; color: var(--brand-gold); font-weight: 600;">${l.role}</span></td>
                  <td><span class="badge badge-info">${l.module}</span></td>
                  <td>
                    <span class="badge ${l.action.includes('DENEGADO') || l.action.includes('BLOQUEADO') ? 'badge-danger' : 'badge-success'}">
                      ${l.action}
                    </span>
                  </td>
                  <td><span style="font-family: monospace; font-size: 0.75rem;">${l.ip}</span></td>
                  <td><span style="font-size: 0.8125rem;">${l.details}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

      </div>
    `;
  }
}

window.auditComponent = new AuditComponent();
