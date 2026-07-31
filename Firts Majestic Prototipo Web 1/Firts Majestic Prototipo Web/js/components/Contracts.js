/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Contracts Management & Drag & Drop Kanban Component
   ========================================================================== */

class ContractsComponent {
  constructor() {
    this.viewMode = "table"; // "table" or "kanban"
    this.statusFilter = "ALL";
  }

  render() {
    const data = window.store.data;
    const canEdit = window.authManager.hasPermission("canEditContracts");

    let contracts = data.contracts.map(c => {
      const days = window.store.calculateDaysRemaining(c.endDate);
      const company = data.companies.find(x => x.id === c.companyId);
      return {
        ...c,
        daysRemaining: days,
        companyName: company ? company.name : "N/A",
        companyRfc: company ? company.rfc : ""
      };
    });

    if (this.statusFilter !== "ALL") {
      contracts = contracts.filter(c => c.status === this.statusFilter);
    }

    return `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        
        <!-- Header & View Mode Switcher -->
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <h1 style="font-size: 1.5rem; font-weight: 800; color: var(--text-main);">Gestión de Contratos Mineros</h1>
            <p style="color: var(--text-muted); font-size: 0.875rem;">Control de vigencias, montos, cálculo automático de días restantes y tablero Kanban.</p>
          </div>
          <div style="display: flex; gap: 0.75rem; align-items: center;">
            
            <!-- View Mode Switcher -->
            <div style="display: flex; background: var(--bg-card); padding: 0.25rem; border-radius: 0.5rem; border: 1px solid var(--border-color);">
              <button class="btn btn-sm ${this.viewMode === 'table' ? 'btn-primary' : 'btn-secondary'}" style="border:none;" onclick="window.contractsComponent.setViewMode('table')">
                <i data-lucide="table"></i> Vista Tabla
              </button>
              <button class="btn btn-sm ${this.viewMode === 'kanban' ? 'btn-primary' : 'btn-secondary'}" style="border:none;" onclick="window.contractsComponent.setViewMode('kanban')">
                <i data-lucide="kanban"></i> Tablero Kanban
              </button>
            </div>

            <button class="btn btn-secondary" onclick="window.exportEngine.exportContracts()">
              <i data-lucide="download"></i> Excel
            </button>

            ${canEdit ? `
              <button class="btn btn-primary" onclick="window.contractsComponent.openContractModal()">
                <i data-lucide="plus-circle"></i> Nuevo Contrato
              </button>
            ` : ''}

          </div>
        </div>

        ${this.viewMode === 'table' ? this.renderTableView(contracts, canEdit) : this.renderKanbanView(contracts, canEdit)}

      </div>

      <!-- Contract Modal Container -->
      <div id="contractModalContainer"></div>
      <!-- PDF View Modal Container -->
      <div id="pdfViewerModalContainer"></div>
    `;
  }

  setViewMode(mode) {
    this.viewMode = mode;
    window.appController.render();
  }

  renderTableView(contracts, canEdit) {
    return `
      <div class="table-container">
        <table class="enterprise-table">
          <thead>
            <tr>
              <th>Número de Contrato</th>
              <th>Empresa Contratista</th>
              <th>Periodo de Vigencia</th>
              <th>Días Restantes</th>
              <th>Monto Total</th>
              <th>Responsable FM</th>
              <th>Estado</th>
              <th style="text-align: right;">Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${contracts.map(c => {
              const isWarning = c.daysRemaining >= 0 && c.daysRemaining <= 30;
              const isCritical = c.daysRemaining >= 0 && c.daysRemaining <= 15;
              const isExpired = c.daysRemaining < 0;

              let daysBadgeClass = "badge-success";
              if (isExpired) daysBadgeClass = "badge-danger";
              else if (isCritical || isWarning) daysBadgeClass = "badge-warning";

              return `
                <tr>
                  <td>
                    <div style="font-weight: 700; color: var(--text-main); font-family: monospace;">${c.number}</div>
                    <div style="font-size: 0.6875rem; color: var(--text-muted);">${c.notes || ''}</div>
                  </td>
                  <td>
                    <div style="font-weight: 600; font-size: 0.875rem;">${c.companyName}</div>
                    <div style="font-size: 0.6875rem; color: var(--text-muted);">${c.companyRfc}</div>
                  </td>
                  <td>
                    <div style="font-size: 0.75rem;"><i data-lucide="calendar" style="width:0.75rem; height:0.75rem; display:inline;"></i> ${c.startDate} a ${c.endDate}</div>
                  </td>
                  <td>
                    <span class="badge ${daysBadgeClass}">
                      ${isExpired ? `VENCIDO (${Math.abs(c.daysRemaining)} días atrás)` : `${c.daysRemaining} días`}
                    </span>
                  </td>
                  <td>
                    <div style="font-weight: 700; color: var(--text-main);">$${c.amount.toLocaleString()} ${c.currency}</div>
                  </td>
                  <td><span style="font-size: 0.75rem;">${c.responsible}</span></td>
                  <td>
                    <span class="badge ${c.status === 'Activo' ? 'badge-success' : c.status === 'Vencido' ? 'badge-danger' : 'badge-warning'}">
                      ${c.status}
                    </span>
                  </td>
                  <td style="text-align: right;">
                    <div style="display: flex; gap: 0.375rem; justify-content: flex-end;">
                      <button class="btn btn-secondary btn-sm" title="Ver Documento PDF" onclick="window.contractsComponent.openPdfModal('${c.number}', '${c.pdfUrl}')">
                        <i data-lucide="file-text"></i> PDF
                      </button>
                      ${canEdit ? `
                        <button class="btn btn-secondary btn-sm" title="Renovar o Editar" onclick="window.contractsComponent.openContractModal('${c.id}')">
                          <i data-lucide="edit"></i>
                        </button>
                      ` : ''}
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  renderKanbanView(contracts, canEdit) {
    const columns = [
      { id: "Activo", title: "Activos", color: "var(--status-success)" },
      { id: "Por Vencer", title: "Por Vencer (<30d)", color: "var(--status-warning)" },
      { id: "En Renovación", title: "En Renovación", color: "var(--brand-primary)" },
      { id: "Vencido", title: "Vencidos", color: "var(--status-danger)" }
    ];

    return `
      <div class="kanban-board">
        ${columns.map(col => {
          const colContracts = contracts.filter(c => c.status === col.id);
          return `
            <div class="kanban-column" ondragover="event.preventDefault()" ondrop="window.contractsComponent.handleKanbanDrop(event, '${col.id}')">
              <div class="kanban-header">
                <span style="font-weight: 700; font-size: 0.875rem; color: ${col.color}; display: flex; align-items: center; gap: 0.375rem;">
                  <span style="width: 8px; height: 8px; border-radius: 9999px; background: ${col.color};"></span> ${col.title}
                </span>
                <span class="badge badge-info">${colContracts.length}</span>
              </div>
              <div class="kanban-cards-container">
                ${colContracts.map(c => `
                  <div class="kanban-card" draggable="true" ondragstart="event.dataTransfer.setData('text/plain', '${c.id}')">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                      <div style="font-weight: 700; font-size: 0.875rem; font-family: monospace; color: var(--text-main);">${c.number}</div>
                      <span class="badge ${c.daysRemaining < 0 ? 'badge-danger' : c.daysRemaining <= 30 ? 'badge-warning' : 'badge-success'}">
                        ${c.daysRemaining}d
                      </span>
                    </div>
                    <div style="font-weight: 600; font-size: 0.8125rem; color: var(--brand-silver); margin-bottom: 0.5rem;">${c.companyName}</div>
                    <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.5rem;">
                      <i data-lucide="dollar-sign" style="width:0.75rem; height:0.75rem; display:inline;"></i> $${c.amount.toLocaleString()} ${c.currency}
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.6875rem; color: var(--text-muted); border-top: 1px solid var(--border-color); padding-top: 0.375rem;">
                      <span>Vence: ${c.endDate}</span>
                      <i data-lucide="file-text" style="width:0.875rem; height:0.875rem; cursor:pointer;" onclick="window.contractsComponent.openPdfModal('${c.number}', '${c.pdfUrl}')"></i>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  handleKanbanDrop(e, targetStatus) {
    e.preventDefault();
    const contractId = e.dataTransfer.getData("text/plain");
    if (contractId) {
      window.store.updateContractStatus(contractId, targetStatus, window.authManager.currentUser.name);
      window.appController.render();
    }
  }

  openContractModal(contractId = null) {
    const isEdit = !!contractId;
    const contract = isEdit ? window.store.data.contracts.find(c => c.id === contractId) : {
      number: `FM-SD-2026-${Math.floor(Math.random() * 899 + 100)}`,
      companyId: window.store.data.companies[0]?.id || "",
      startDate: new Date().toISOString().split("T")[0],
      endDate: "2027-12-31",
      amount: 500000.00,
      currency: "USD",
      responsible: window.authManager.currentUser.name,
      notes: ""
    };

    const modalHtml = `
      <div class="modal-overlay active" id="contractModal">
        <div class="modal-content">
          <div style="padding: 1.25rem; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
            <div style="font-weight: 700; font-size: 1.125rem; color: var(--text-main);">
              ${isEdit ? 'Editar Contrato Minero' : 'Registrar Nuevo Contrato Minero'}
            </div>
            <button class="btn btn-secondary btn-sm" onclick="document.getElementById('contractModal').remove()">&times;</button>
          </div>
          <form onsubmit="window.contractsComponent.saveContract(event, '${contractId || ''}')" style="padding: 1.5rem;">
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Número de Contrato *</label>
                <input type="text" id="cntNumber" class="form-input" required value="${contract.number}" style="font-family: monospace;" />
              </div>
              <div class="form-group">
                <label class="form-label">Empresa Contratista *</label>
                <select id="cntCompanyId" class="form-select" required>
                  ${window.store.data.companies.map(comp => `
                    <option value="${comp.id}" ${comp.id === contract.companyId ? 'selected' : ''}>${comp.name} (${comp.rfc})</option>
                  `).join('')}
                </select>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Fecha de Inicio *</label>
                <input type="date" id="cntStartDate" class="form-input" required value="${contract.startDate}" />
              </div>
              <div class="form-group">
                <label class="form-label">Fecha de Vencimiento *</label>
                <input type="date" id="cntEndDate" class="form-input" required value="${contract.endDate}" />
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Monto Total *</label>
                <input type="number" step="0.01" id="cntAmount" class="form-input" required value="${contract.amount}" />
              </div>
              <div class="form-group">
                <label class="form-label">Moneda</label>
                <select id="cntCurrency" class="form-select">
                  <option value="USD" ${contract.currency === 'USD' ? 'selected' : ''}>USD ($ Dólares)</option>
                  <option value="MXN" ${contract.currency === 'MXN' ? 'selected' : ''}>MXN ($ Pesos Mex)</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Responsable First Majestic Silver Corp *</label>
              <input type="text" id="cntResponsible" class="form-input" required value="${contract.responsible}" />
            </div>

            <div class="form-group">
              <label class="form-label">Notas u Alcance del Contrato</label>
              <textarea id="cntNotes" class="form-textarea" rows="3">${contract.notes || ''}</textarea>
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.5rem;">
              <button type="button" class="btn btn-secondary" onclick="document.getElementById('contractModal').remove()">Cancelar</button>
              <button type="submit" class="btn btn-primary">Guardar Contrato</button>
            </div>

          </form>
        </div>
      </div>
    `;

    document.getElementById("contractModalContainer").innerHTML = modalHtml;
  }

  saveContract(e, id) {
    e.preventDefault();
    const payload = {
      number: document.getElementById("cntNumber").value,
      companyId: document.getElementById("cntCompanyId").value,
      startDate: document.getElementById("cntStartDate").value,
      endDate: document.getElementById("cntEndDate").value,
      amount: parseFloat(document.getElementById("cntAmount").value),
      currency: document.getElementById("cntCurrency").value,
      responsible: document.getElementById("cntResponsible").value,
      notes: document.getElementById("cntNotes").value,
      pdfUrl: `CONTRATO_${document.getElementById("cntNumber").value.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`
    };

    if (id) {
      const idx = window.store.data.contracts.findIndex(c => c.id === id);
      if (idx !== -1) {
        window.store.data.contracts[idx] = { ...window.store.data.contracts[idx], ...payload };
        window.store.data.contracts[idx].status = window.store.getContractStatus(payload.endDate);
        window.store.logAudit(window.authManager.currentUser.name, "MODIFICAR_CONTRATO", "Contratos", `Actualizado contrato ${payload.number}`);
        window.store.saveData();
      }
    } else {
      window.store.addContract(payload, window.authManager.currentUser.name);
    }

    document.getElementById("contractModal").remove();
    window.appController.render();
  }

  openPdfModal(contractNumber, pdfUrl) {
    const modalHtml = `
      <div class="modal-overlay active" id="pdfModal">
        <div class="modal-content" style="max-width: 800px;">
          <div style="padding: 1.25rem; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; background: var(--bg-main);">
            <div style="font-weight: 700; font-size: 1rem; color: var(--text-main); display: flex; align-items: center; gap: 0.5rem;">
              <i data-lucide="file-text" style="color: var(--brand-primary);"></i> Visor de Documento PDF: ${contractNumber}
            </div>
            <button class="btn btn-secondary btn-sm" onclick="document.getElementById('pdfModal').remove()">&times;</button>
          </div>
          <div style="padding: 2rem; background: #ffffff; color: #0f172a; font-family: serif; min-height: 400px; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="text-align: center; border-bottom: 2px solid #0f172a; padding-bottom: 1rem; margin-bottom: 1.5rem;">
                <h2 style="font-family: sans-serif; font-size: 1.25rem; font-weight: 900; letter-spacing: 1px; color: #0f172a;">FIRST MAJESTIC SILVER CORP</h2>
                <div style="font-size: 0.875rem; color: #64748b; font-family: sans-serif;">CONTRATO DE PRESTACIÓN DE SERVICIOS MINEROS ESPECIALIZADOS</div>
                <div style="font-size: 0.75rem; font-weight: bold; margin-top: 4px; font-family: monospace;">CLÁUSULA ARCHIVO: ${pdfUrl}</div>
              </div>
              <p style="font-size: 0.875rem; line-height: 1.6; margin-bottom: 1rem;">
                En Tayoltita, Durango, se celebra el presente instrumento jurídico entre <strong>First Majestic Silver Corp (Mina San Dimas)</strong> y la empresa contratista adscrita. El presente documento certifica las obligaciones de seguridad industrial, normatividad NOM-023-STPS y pólizas de seguro vigentes.
              </p>
              <div style="background: #f1f5f9; padding: 1rem; border-left: 4px solid #3b82f6; font-family: sans-serif; font-size: 0.8125rem; margin-top: 1.5rem;">
                <strong>Resumen de Inteligencia Artificial Gemini:</strong><br>
                ✓ Contrato válido y registrado en el sistema.<br>
                ✓ Incluye cláusula de rescisión inmediata en caso de incumplimiento de seguro de responsabilidad civil minera.<br>
                ✓ Cumplimiento estricto de auditoría SAT y retenciones ISR/IVA.
              </div>
            </div>
            <div style="display: flex; justify-content: space-around; margin-top: 3rem; text-align: center; font-family: sans-serif; font-size: 0.75rem;">
              <div style="border-top: 1px solid #0f172a; width: 200px; padding-top: 4px;">Superintendencia Minera FM</div>
              <div style="border-top: 1px solid #0f172a; width: 200px; padding-top: 4px;">Representante Contratista</div>
            </div>
          </div>
          <div style="padding: 1rem; background: var(--bg-main); border-top: 1px solid var(--border-color); text-align: right; border-radius: 0 0 1rem 1rem;">
            <button class="btn btn-primary" onclick="alert('Descargando archivo PDF original...')">
              <i data-lucide="download"></i> Descargar PDF Original
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("pdfViewerModalContainer").innerHTML = modalHtml;
    if (window.lucide) window.lucide.createIcons();
  }
}

window.contractsComponent = new ContractsComponent();
