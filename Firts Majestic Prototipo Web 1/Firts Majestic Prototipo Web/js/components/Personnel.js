/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Personnel & DC-3 Training Certifications Component
   ========================================================================== */

class PersonnelComponent {
  render() {
    const data = window.store.data;
    const canEdit = window.authManager.hasPermission("canEditPersonnel");

    return `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <h1 style="font-size: 1.5rem; font-weight: 800; color: var(--text-main);">Personal Contratista & Certificaciones DC-3 STPS</h1>
            <p style="color: var(--text-muted); font-size: 0.875rem;">Control de trabajadores en mina, inducción de seguridad NOM-023-STPS y constancias de habilidades.</p>
          </div>
          <div style="display: flex; gap: 0.75rem;">
            <button class="btn btn-secondary" onclick="window.exportEngine.exportPersonnel()">
              <i data-lucide="download"></i> Excel
            </button>
            ${canEdit ? `
              <button class="btn btn-primary" onclick="window.personnelComponent.openWorkerModal()">
                <i data-lucide="user-plus"></i> Registrar Trabajador
              </button>
            ` : ''}
          </div>
        </div>

        <!-- Personnel Table Grid -->
        <div class="table-container">
          <table class="enterprise-table">
            <thead>
              <tr>
                <th>Fotografía / Nombre</th>
                <th>CURP</th>
                <th>Puesto / Función</th>
                <th>Empresa Contratista</th>
                <th>Cursos DC-3 & Capacitaciones STPS</th>
                <th>Estatus de Acceso</th>
                <th style="text-align: right;">Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${data.workers.map(w => {
                const comp = data.companies.find(c => c.id === w.companyId);
                const workerTrainings = data.trainings.filter(t => t.workerId === w.id);

                return `
                  <tr>
                    <td>
                      <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <img src="${w.photo || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=60'}" style="width: 2.25rem; height: 2.25rem; border-radius: 9999px; object-fit: cover; border: 2px solid var(--border-color);" />
                        <div>
                          <div style="font-weight: 700; color: var(--text-main); font-size: 0.875rem;">${w.name}</div>
                          <div style="font-size: 0.6875rem; color: var(--text-muted);">${w.phone}</div>
                        </div>
                      </div>
                    </td>
                    <td><span style="font-family: monospace; font-weight: 700; font-size: 0.8125rem;">${w.curp}</span></td>
                    <td><span style="font-size: 0.8125rem; font-weight: 600;">${w.position}</span></td>
                    <td>
                      <div style="font-weight: 600; font-size: 0.8125rem;">${comp ? comp.name : 'N/A'}</div>
                      <div style="font-size: 0.6875rem; color: var(--text-muted);">${comp ? comp.rfc : ''}</div>
                    </td>
                    <td>
                      <div style="display: flex; flex-direction: column; gap: 0.25rem;">
                        ${workerTrainings.length === 0 ? `<span style="font-size:0.75rem; color:var(--text-muted);">Sin cursos registrados</span>` : ''}
                        ${workerTrainings.map(t => {
                          const isExp = window.store.calculateDaysRemaining(t.expiryDate) < 0;
                          return `
                            <div style="font-size: 0.6875rem; padding: 2px 6px; border-radius: 4px; background: var(--bg-main); border-left: 2px solid ${isExp ? 'var(--status-danger)' : 'var(--status-success)'};">
                              <strong>${t.courseName}</strong> (Vence: ${t.expiryDate})
                            </div>
                          `;
                        }).join('')}
                      </div>
                    </td>
                    <td>
                      <span class="badge ${w.status === 'Permitido' ? 'badge-success' : 'badge-danger'}">
                        ${w.status}
                      </span>
                    </td>
                    <td style="text-align: right;">
                      ${canEdit ? `
                        <button class="btn btn-secondary btn-sm" onclick="window.personnelComponent.openDc3Modal('${w.id}')">
                          <i data-lucide="plus"></i> Agregar DC-3
                        </button>
                      ` : ''}
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>

      </div>

      <!-- Worker Modal Container -->
      <div id="workerModalContainer"></div>
    `;
  }

  openWorkerModal() {
    const modalHtml = `
      <div class="modal-overlay active" id="wrkModal">
        <div class="modal-content">
          <div style="padding: 1.25rem; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
            <div style="font-weight: 700; font-size: 1.125rem; color: var(--text-main);">Registrar Nuevo Trabajador Contratista</div>
            <button class="btn btn-secondary btn-sm" onclick="document.getElementById('wrkModal').remove()">&times;</button>
          </div>
          <form onsubmit="window.personnelComponent.saveWorker(event)" style="padding: 1.5rem;">
            
            <div class="form-group">
              <label class="form-label">Empresa Contratista *</label>
              <select id="wrkCompId" class="form-select" required>
                ${window.store.data.companies.map(comp => `<option value="${comp.id}">${comp.name} (${comp.rfc})</option>`).join('')}
              </select>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Nombre Completo del Trabajador *</label>
                <input type="text" id="wrkName" class="form-input" required placeholder="ej. Juan Pedro Morales" />
              </div>
              <div class="form-group">
                <label class="form-label">CURP *</label>
                <input type="text" id="wrkCurp" class="form-input" required style="font-family: monospace;" maxlength="18" placeholder="18 caracteres" />
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Puesto o Función en Mina *</label>
                <input type="text" id="wrkPosition" class="form-input" required placeholder="ej. Perforista, Electromecánico..." />
              </div>
              <div class="form-group">
                <label class="form-label">Teléfono de Contacto</label>
                <input type="text" id="wrkPhone" class="form-input" placeholder="+52 618 123 4567" />
              </div>
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.5rem;">
              <button type="button" class="btn btn-secondary" onclick="document.getElementById('wrkModal').remove()">Cancelar</button>
              <button type="submit" class="btn btn-primary">Guardar Trabajador</button>
            </div>

          </form>
        </div>
      </div>
    `;

    document.getElementById("workerModalContainer").innerHTML = modalHtml;
  }

  saveWorker(e) {
    e.preventDefault();
    const payload = {
      companyId: document.getElementById("wrkCompId").value,
      name: document.getElementById("wrkName").value,
      curp: document.getElementById("wrkCurp").value.toUpperCase(),
      position: document.getElementById("wrkPosition").value,
      phone: document.getElementById("wrkPhone").value,
      status: "Permitido",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&auto=format&fit=crop&q=60"
    };

    window.store.addWorker(payload, window.authManager.currentUser.name);
    document.getElementById("wrkModal").remove();
    window.appController.render();
  }

  openDc3Modal(workerId) {
    const modalHtml = `
      <div class="modal-overlay active" id="dc3Modal">
        <div class="modal-content">
          <div style="padding: 1.25rem; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
            <div style="font-weight: 700; font-size: 1.125rem; color: var(--text-main);">Agregar Curso / Constancia DC-3 STPS</div>
            <button class="btn btn-secondary btn-sm" onclick="document.getElementById('dc3Modal').remove()">&times;</button>
          </div>
          <form onsubmit="window.personnelComponent.saveDc3(event, '${workerId}')" style="padding: 1.5rem;">
            
            <div class="form-group">
              <label class="form-label">Nombre del Curso STPS *</label>
              <select id="dc3Name" class="form-select">
                <option value="DC-3 Inducción de Seguridad Minera e Identificación de Peligros (NOM-023-STPS)">NOM-023-STPS Inducción Minera</option>
                <option value="DC-3 Operación Segura de Maquinaria de Perforación">Operación Maquinaria Perforación</option>
                <option value="DC-3 Trabajos en Alturas y Subestaciones Eléctricas">Trabajos en Alturas / Subestación</option>
                <option value="DC-3 Entradas a Espacios Confinados en Mina">Espacios Confinados</option>
                <option value="DC-3 Manejo de Sustancias Químicas y Reactivos Hazmat">Manejo Hazmat</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Agente Capacitador / Instructor *</label>
              <input type="text" id="dc3Instructor" class="form-input" required value="Capacitaciones Mineras de México S.C." />
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Fecha de Impartición *</label>
                <input type="date" id="dc3Issue" class="form-input" required value="${new Date().toISOString().split('T')[0]}" />
              </div>
              <div class="form-group">
                <label class="form-label">Fecha de Vencimiento Constancia *</label>
                <input type="date" id="dc3Expiry" class="form-input" required value="2027-12-31" />
              </div>
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.5rem;">
              <button type="button" class="btn btn-secondary" onclick="document.getElementById('dc3Modal').remove()">Cancelar</button>
              <button type="submit" class="btn btn-primary">Registrar DC-3</button>
            </div>

          </form>
        </div>
      </div>
    `;

    document.getElementById("workerModalContainer").innerHTML = modalHtml;
  }

  saveDc3(e, workerId) {
    e.preventDefault();
    const expiry = document.getElementById("dc3Expiry").value;
    const isExp = window.store.calculateDaysRemaining(expiry) < 0;

    const payload = {
      id: "trn-" + Date.now().toString(36),
      workerId: workerId,
      courseName: document.getElementById("dc3Name").value,
      instructor: document.getElementById("dc3Instructor").value,
      issueDate: document.getElementById("dc3Issue").value,
      expiryDate: expiry,
      certificatePdf: `DC3_${workerId}.pdf`,
      status: isExp ? "Vencido" : "Vigente"
    };

    window.store.data.trainings.push(payload);
    window.store.logAudit(window.authManager.currentUser.name, "REGISTRAR_DC3", "Personal", `Registrado DC-3 ${payload.courseName}`);
    window.store.saveData();

    document.getElementById("dc3Modal").remove();
    window.appController.render();
  }
}

window.personnelComponent = new PersonnelComponent();
