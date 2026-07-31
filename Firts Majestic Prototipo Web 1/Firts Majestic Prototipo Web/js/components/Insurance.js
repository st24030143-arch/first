/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Insurance Policies & Risk Coverage Component
   ========================================================================== */

class InsuranceComponent {
  render() {
    const data = window.store.data;
    const canEdit = window.authManager.hasPermission("canEditInsurance");

    return `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <h1 style="font-size: 1.5rem; font-weight: 800; color: var(--text-main);">Gestión de Seguros y Pólizas de Riesgo Minero</h1>
            <p style="color: var(--text-muted); font-size: 0.875rem;">Supervisión de seguro de responsabilidad civil subterránea y accidentes laborales.</p>
          </div>
          <div style="display: flex; gap: 0.75rem;">
            <button class="btn btn-secondary" onclick="window.exportEngine.exportInsurances()">
              <i data-lucide="download"></i> Excel
            </button>
            ${canEdit ? `
              <button class="btn btn-primary" onclick="window.insuranceComponent.openInsuranceModal()">
                <i data-lucide="shield-plus"></i> Registrar Póliza
              </button>
            ` : ''}
          </div>
        </div>

        <!-- Insurance Table -->
        <div class="table-container">
          <table class="enterprise-table">
            <thead>
              <tr>
                <th>Compañía Aseguradora</th>
                <th>Número de Póliza</th>
                <th>Empresa Contratista</th>
                <th>Tipo de Seguro</th>
                <th>Monto de Cobertura</th>
                <th>Vigencia (Inicio - Fin)</th>
                <th>Estado</th>
                <th style="text-align: right;">Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${data.insurances.map(i => {
                const comp = data.companies.find(c => c.id === i.companyId);
                const days = window.store.calculateDaysRemaining(i.endDate);
                const isExpired = days < 0;
                const isWarning = days >= 0 && days <= 30;

                return `
                  <tr>
                    <td>
                      <div style="font-weight: 700; color: var(--text-main); display: flex; align-items: center; gap: 0.5rem;">
                        <i data-lucide="shield-check" style="color: var(--brand-gold); width:1.125rem; height:1.125rem;"></i> ${i.insurer}
                      </div>
                    </td>
                    <td><span style="font-family: monospace; font-weight: 700; font-size: 0.8125rem;">${i.policyNumber}</span></td>
                    <td>
                      <div style="font-weight: 600; font-size: 0.875rem;">${comp ? comp.name : 'N/A'}</div>
                      <div style="font-size: 0.6875rem; color: var(--text-muted);">${comp ? comp.rfc : ''}</div>
                    </td>
                    <td><span style="font-size: 0.8125rem;">${i.type}</span></td>
                    <td><div style="font-weight: 700; color: var(--status-success);">$${i.coverageAmount.toLocaleString()} ${i.currency}</div></td>
                    <td><span style="font-size: 0.75rem;">${i.startDate} a ${i.endDate}</span></td>
                    <td>
                      <span class="badge ${isExpired ? 'badge-danger' : isWarning ? 'badge-warning' : 'badge-success'}">
                        ${isExpired ? 'VENCIDO' : isWarning ? 'POR VENCER' : 'VIGENTE'}
                      </span>
                    </td>
                    <td style="text-align: right;">
                      <button class="btn btn-secondary btn-sm" onclick="window.notificationEngine.showEmailSimulatorModal('ALERTA PÓLIZA SEGURO: ${i.policyNumber}', '${comp ? comp.email : 'contratista@empresa.com'}', 'Estimado contratista,\\n\\nLe notificamos que su póliza de seguro ${i.policyNumber} vence el ${i.endDate}. Por favor renueve y cargue su nueva carátula de póliza para no afectar su acceso a las instalaciones mineras de First Majestic Silver Corp.')">
                        <i data-lucide="mail"></i> Notificar
                      </button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>

      </div>

      <!-- Modal Container -->
      <div id="insuranceModalContainer"></div>
    `;
  }

  openInsuranceModal() {
    const modalHtml = `
      <div class="modal-overlay active" id="insModal">
        <div class="modal-content">
          <div style="padding: 1.25rem; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
            <div style="font-weight: 700; font-size: 1.125rem; color: var(--text-main);">Registrar Nueva Póliza de Seguro</div>
            <button class="btn btn-secondary btn-sm" onclick="document.getElementById('insModal').remove()">&times;</button>
          </div>
          <form onsubmit="window.insuranceComponent.saveInsurance(event)" style="padding: 1.5rem;">
            
            <div class="form-group">
              <label class="form-label">Empresa Contratista *</label>
              <select id="insCompId" class="form-select" required>
                ${window.store.data.companies.map(comp => `<option value="${comp.id}">${comp.name} (${comp.rfc})</option>`).join('')}
              </select>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Compañía Aseguradora *</label>
                <input type="text" id="insInsurer" class="form-input" required placeholder="ej. AXA, GNP, MAPFRE..." />
              </div>
              <div class="form-group">
                <label class="form-label">Número de Póliza *</label>
                <input type="text" id="insPolicy" class="form-input" required style="font-family: monospace;" />
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Tipo de Seguro *</label>
                <select id="insType" class="form-select">
                  <option value="Responsabilidad Civil Minera y Subterránea">RC Minera y Subterránea</option>
                  <option value="Seguro de Accidentes de Trabajo Minero">Accidentes de Trabajo</option>
                  <option value="Responsabilidad Civil General">RC General</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Monto de Cobertura *</label>
                <input type="number" id="insCoverage" class="form-input" required value="1000000" />
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Fecha de Inicio *</label>
                <input type="date" id="insStart" class="form-input" required value="${new Date().toISOString().split('T')[0]}" />
              </div>
              <div class="form-group">
                <label class="form-label">Fecha de Vencimiento *</label>
                <input type="date" id="insEnd" class="form-input" required value="2027-12-31" />
              </div>
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.5rem;">
              <button type="button" class="btn btn-secondary" onclick="document.getElementById('insModal').remove()">Cancelar</button>
              <button type="submit" class="btn btn-primary">Guardar Póliza</button>
            </div>

          </form>
        </div>
      </div>
    `;

    document.getElementById("insuranceModalContainer").innerHTML = modalHtml;
  }

  saveInsurance(e) {
    e.preventDefault();
    const endDate = document.getElementById("insEnd").value;
    const days = window.store.calculateDaysRemaining(endDate);
    let status = "Vigente";
    if (days < 0) status = "Vencido";
    else if (days <= 30) status = "Por Vencer";

    const payload = {
      companyId: document.getElementById("insCompId").value,
      insurer: document.getElementById("insInsurer").value,
      policyNumber: document.getElementById("insPolicy").value,
      type: document.getElementById("insType").value,
      coverageAmount: parseFloat(document.getElementById("insCoverage").value),
      currency: "USD",
      startDate: document.getElementById("insStart").value,
      endDate: endDate,
      status: status,
      pdfUrl: `POLIZA_${document.getElementById("insPolicy").value}.pdf`
    };

    window.store.addInsurance(payload, window.authManager.currentUser.name);
    document.getElementById("insModal").remove();
    window.appController.render();
  }
}

window.insuranceComponent = new InsuranceComponent();
