/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Digital Document Repository & Drag-and-Drop PDF Manager
   ========================================================================== */

class DocumentsComponent {
  render() {
    const data = window.store.data;
    const canEdit = window.authManager.hasPermission("canEditDocuments");

    return `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <h1 style="font-size: 1.5rem; font-weight: 800; color: var(--text-main);">Expediente Digital de Documentos PDF</h1>
            <p style="color: var(--text-muted); font-size: 0.875rem;">Repositorio legal, opiniones SAT 32-D, actas constitutivas y certificaciones de contratistas.</p>
          </div>
          ${canEdit ? `
            <button class="btn btn-primary" onclick="window.documentsComponent.openUploadModal()">
              <i data-lucide="upload-cloud"></i> Cargar Documento PDF
            </button>
          ` : ''}
        </div>

        <!-- Drag & Drop Upload Zone Preview Banner -->
        ${canEdit ? `
          <div 
            class="glass-panel" 
            style="padding: 2rem; border: 2px dashed var(--brand-primary); text-align: center; cursor: pointer; transition: all 0.3s ease;"
            ondragover="event.preventDefault(); this.style.borderColor='var(--brand-gold)';"
            ondragleave="this.style.borderColor='var(--brand-primary)';"
            ondrop="window.documentsComponent.handleDropFile(event)"
            onclick="window.documentsComponent.openUploadModal()"
          >
            <div style="width: 3.5rem; height: 3.5rem; background: rgba(59, 130, 246, 0.15); border-radius: 9999px; display: inline-flex; align-items: center; justify-content: center; color: var(--brand-primary); margin-bottom: 0.75rem;">
              <i data-lucide="file-up" style="width: 2rem; height: 2rem;"></i>
            </div>
            <div style="font-weight: 700; font-size: 1rem; color: var(--text-main);">Arrastra y suelta aquí documentos PDF o haz clic para examinar</div>
            <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.25rem;">Admite INE, RFC, Acta Constitutiva, Licencias, Certificaciones DC-3 (Máx 25 MB)</div>
          </div>
        ` : ''}

        <!-- Documents Data Table -->
        <div class="table-container">
          <table class="enterprise-table">
            <thead>
              <tr>
                <th>Tipo de Documento</th>
                <th>Empresa Contratista</th>
                <th>Número / Folio Documento</th>
                <th>Fecha Emisión</th>
                <th>Fecha Vencimiento</th>
                <th>Estado de Vigencia</th>
                <th>Notas / Observaciones</th>
                <th style="text-align: right;">Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${data.documents.map(d => {
                const comp = data.companies.find(c => c.id === d.companyId);
                const days = window.store.calculateDaysRemaining(d.expiryDate);
                const isExpired = days < 0;
                const isWarning = days >= 0 && days <= 30;

                return `
                  <tr>
                    <td>
                      <div style="font-weight: 700; color: var(--text-main); display: flex; align-items: center; gap: 0.5rem;">
                        <i data-lucide="file-text" style="color: var(--brand-primary); width:1.125rem; height:1.125rem;"></i> ${d.type}
                      </div>
                    </td>
                    <td>
                      <div style="font-weight: 600; font-size: 0.875rem;">${comp ? comp.name : 'N/A'}</div>
                      <div style="font-size: 0.6875rem; color: var(--text-muted);">${comp ? comp.rfc : ''}</div>
                    </td>
                    <td><span style="font-family: monospace; font-size: 0.8125rem;">${d.number}</span></td>
                    <td><span style="font-size: 0.75rem;">${d.issueDate}</span></td>
                    <td><span style="font-size: 0.75rem;">${d.expiryDate}</span></td>
                    <td>
                      <span class="badge ${isExpired ? 'badge-danger' : isWarning ? 'badge-warning' : 'badge-success'}">
                        ${isExpired ? 'VENCIDO' : isWarning ? 'POR VENCER' : 'VIGENTE'}
                      </span>
                    </td>
                    <td><span style="font-size: 0.75rem; color: var(--text-muted);">${d.notes || '-'}</span></td>
                    <td style="text-align: right;">
                      <button class="btn btn-secondary btn-sm" onclick="alert('Abriendo documento PDF: ${d.pdfUrl}')">
                        <i data-lucide="eye"></i> Ver PDF
                      </button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>

      </div>

      <!-- Upload Modal Container -->
      <div id="uploadDocModalContainer"></div>
    `;
  }

  handleDropFile(e) {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      this.openUploadModal(files[0].name);
    }
  }

  openUploadModal(fileName = "") {
    const modalHtml = `
      <div class="modal-overlay active" id="uploadModal">
        <div class="modal-content">
          <div style="padding: 1.25rem; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
            <div style="font-weight: 700; font-size: 1.125rem; color: var(--text-main);">Subir Documento Digital PDF</div>
            <button class="btn btn-secondary btn-sm" onclick="document.getElementById('uploadModal').remove()">&times;</button>
          </div>
          <form onsubmit="window.documentsComponent.saveDocument(event)" style="padding: 1.5rem;">
            
            <div class="form-group">
              <label class="form-label">Empresa Contratista *</label>
              <select id="docCompId" class="form-select" required>
                ${window.store.data.companies.map(comp => `<option value="${comp.id}">${comp.name} (${comp.rfc})</option>`).join('')}
              </select>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Tipo de Documento *</label>
                <select id="docType" class="form-select">
                  <option value="Acta Constitutiva">Acta Constitutiva</option>
                  <option value="Opinión de Cumplimiento SAT (32-D)">Opinión de Cumplimiento SAT (32-D)</option>
                  <option value="Póliza de Seguro Responsabilidad Civil">Póliza de Seguro RC</option>
                  <option value="Permiso SEDENA Portación de Armas">Permiso SEDENA</option>
                  <option value="Licencia Minera Ambiental">Licencia Minera Ambiental</option>
                  <option value="Constancia Situación Fiscal">Constancia Situación Fiscal</option>
                  <option value="Identificación Oficial INE">Identificación Oficial INE</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Número o Folio de Documento *</label>
                <input type="text" id="docNumber" class="form-input" required placeholder="ej. SAT-2026-0091" />
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Fecha de Emisión *</label>
                <input type="date" id="docIssue" class="form-input" required value="${new Date().toISOString().split('T')[0]}" />
              </div>
              <div class="form-group">
                <label class="form-label">Fecha de Vencimiento *</label>
                <input type="date" id="docExpiry" class="form-input" required value="2027-12-31" />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Archivo PDF *</label>
              <input type="file" accept=".pdf" class="form-input" />
              ${fileName ? `<div style="font-size:0.75rem; color:var(--brand-gold); margin-top:4px;">Archivo seleccionado: ${fileName}</div>` : ''}
            </div>

            <div class="form-group">
              <label class="form-label">Notas u Observaciones</label>
              <textarea id="docNotes" class="form-textarea" rows="2"></textarea>
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.5rem;">
              <button type="button" class="btn btn-secondary" onclick="document.getElementById('uploadModal').remove()">Cancelar</button>
              <button type="submit" class="btn btn-primary">Cargar y Guardar</button>
            </div>

          </form>
        </div>
      </div>
    `;

    document.getElementById("uploadDocModalContainer").innerHTML = modalHtml;
  }

  saveDocument(e) {
    e.preventDefault();
    const expiry = document.getElementById("docExpiry").value;
    const days = window.store.calculateDaysRemaining(expiry);
    let status = "Vigente";
    if (days < 0) status = "Vencido";
    else if (days <= 30) status = "Por Vencer";

    const payload = {
      companyId: document.getElementById("docCompId").value,
      type: document.getElementById("docType").value,
      number: document.getElementById("docNumber").value,
      issueDate: document.getElementById("docIssue").value,
      expiryDate: expiry,
      status: status,
      pdfUrl: `DOC_${document.getElementById("docNumber").value}.pdf`,
      notes: document.getElementById("docNotes").value
    };

    window.store.addDocument(payload, window.authManager.currentUser.name);
    document.getElementById("uploadModal").remove();
    window.appController.render();
  }
}

window.documentsComponent = new DocumentsComponent();
