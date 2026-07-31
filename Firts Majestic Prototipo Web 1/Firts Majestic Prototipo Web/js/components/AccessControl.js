/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Mine Gate Access Control & Real-time Verification Engine
   ========================================================================== */

class AccessControlComponent {
  render() {
    const data = window.store.data;
    const canManage = window.authManager.hasPermission("canManageAccess");

    return `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <h1 style="font-size: 1.5rem; font-weight: 800; color: var(--text-main);">Control de Accesos a Instalaciones Mineras</h1>
            <p style="color: var(--text-muted); font-size: 0.875rem;">Verificación en tiempo real de trabajadores contratistas en garitas y bocaminas.</p>
          </div>
          <span class="badge badge-info"><i data-lucide="shield"></i> Garita Activa: Mina San Dimas / Santa Elena</span>
        </div>

        <!-- Quick Access Verifier Card -->
        <div class="glass-panel" style="padding: 1.5rem; border-left: 5px solid var(--brand-primary);">
          <div style="font-weight: 800; font-size: 1.125rem; color: var(--text-main); margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
            <i data-lucide="qr-code" style="color: var(--brand-gold);"></i> Validador Rápido de Ingreso (Escanear CURP / RFC / ID)
          </div>
          <div style="display: flex; gap: 1rem; margin-top: 1rem;">
            <input 
              type="text" 
              id="verifierCurpInput"
              class="form-input" 
              placeholder="Ingrese o escanee CURP del trabajador (ej. MOLJ880412HDFR09)..." 
              style="font-family: monospace; font-size: 1rem; padding: 0.75rem 1rem;" 
              onkeypress="if(event.key==='Enter') window.accessControlComponent.verifyWorkerAccess()"
            />
            <button class="btn btn-primary" onclick="window.accessControlComponent.verifyWorkerAccess()">
              <i data-lucide="search"></i> Validar Estatus de Ingreso
            </button>
          </div>

          <!-- Result Container -->
          <div id="verifierResultBox" style="margin-top: 1rem; display: none;"></div>
        </div>

        <!-- Access History Log Table -->
        <div class="glass-panel" style="padding: 1.25rem;">
          <div style="font-weight: 700; font-size: 1rem; color: var(--text-main); margin-bottom: 1rem;">
            Historial Reciente de Intentos de Ingreso a Garita
          </div>
          <div class="table-container">
            <table class="enterprise-table">
              <thead>
                <tr>
                  <th>Fecha y Hora</th>
                  <th>Trabajador</th>
                  <th>Empresa Contratista</th>
                  <th>Punto de Acceso / Unidad</th>
                  <th>Resultado Acceso</th>
                  <th>Motivo de Permiso / Denegación</th>
                </tr>
              </thead>
              <tbody>
                ${data.accessLogs.map(acc => {
                  const worker = data.workers.find(w => w.id === acc.workerId);
                  const company = data.companies.find(c => c.id === acc.companyId);

                  return `
                    <tr>
                      <td><span style="font-family: monospace; font-size: 0.75rem;">${acc.timestamp}</span></td>
                      <td>
                        <div style="font-weight: 700; font-size: 0.875rem;">${worker ? worker.name : 'Desconocido'}</div>
                        <div style="font-size: 0.6875rem; color: var(--text-muted); font-family: monospace;">${worker ? worker.curp : ''}</div>
                      </td>
                      <td>
                        <div style="font-weight: 600; font-size: 0.8125rem;">${company ? company.name : 'N/A'}</div>
                      </td>
                      <td><span style="font-size: 0.8125rem;">${acc.site}</span></td>
                      <td>
                        <span class="badge ${acc.allowed ? 'badge-success' : 'badge-danger'}">
                          ${acc.allowed ? 'PERMITIDO' : 'DENEGADO'}
                        </span>
                      </td>
                      <td><span style="font-size: 0.75rem; color: ${acc.allowed ? 'var(--status-success)' : 'var(--status-danger)'};">${acc.reason}</span></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;
  }

  verifyWorkerAccess() {
    const input = document.getElementById("verifierCurpInput").value.trim().toUpperCase();
    const resultBox = document.getElementById("verifierResultBox");
    if (!input) return;

    const data = window.store.data;
    const worker = data.workers.find(w => w.curp === input || w.name.toUpperCase().includes(input));

    if (!worker) {
      resultBox.style.display = "block";
      resultBox.innerHTML = `
        <div style="padding: 1rem; background: var(--status-danger-bg); border: 1px solid var(--status-danger); border-radius: 0.5rem; color: var(--status-danger); font-weight: 700;">
          ❌ TRABAJADOR NO ENCONTRADO EN LA BASE DE DATOS MINERA. INGRESO DENEGADO.
        </div>
      `;
      return;
    }

    const company = data.companies.find(c => c.id === worker.companyId);
    const insurances = data.insurances.filter(i => i.companyId === worker.companyId);
    const trainings = data.trainings.filter(t => t.workerId === worker.id);

    let allowed = true;
    let reasons = [];

    if (company && company.status === "Bloqueado") {
      allowed = false;
      reasons.push("Empresa contratista " + company.name + " BLOQUEADA por administración.");
    }

    const expiredIns = insurances.find(i => window.store.calculateDaysRemaining(i.endDate) < 0);
    if (expiredIns) {
      allowed = false;
      reasons.push("Póliza de seguro " + expiredIns.policyNumber + " VENCIDA.");
    }

    const expiredDc3 = trainings.find(t => window.store.calculateDaysRemaining(t.expiryDate) < 0);
    if (expiredDc3) {
      allowed = false;
      reasons.push("Constancia DC-3 " + expiredDc3.courseName + " VENCIDA.");
    }

    const finalReason = allowed ? "Acceso Autorizado. Todos los documentos y DC-3 vigentes." : "ACCESO DENEGADO: " + reasons.join(" | ");

    // Save log entry
    window.store.addAccessLog({
      workerId: worker.id,
      companyId: worker.companyId,
      site: "Garita Principal Mina San Dimas",
      allowed: allowed,
      reason: finalReason
    }, window.authManager.currentUser.name);

    resultBox.style.display = "block";
    resultBox.innerHTML = `
      <div style="padding: 1.25rem; background: ${allowed ? 'var(--status-success-bg)' : 'var(--status-danger-bg)'}; border: 2px solid ${allowed ? 'var(--status-success)' : 'var(--status-danger)'}; border-radius: 0.75rem;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div style="display: flex; align-items: center; gap: 1rem;">
            <img src="${worker.photo}" style="width: 3.5rem; height: 3.5rem; border-radius: 9999px; border: 3px solid ${allowed ? 'var(--status-success)' : 'var(--status-danger)'};" />
            <div>
              <div style="font-size: 1.25rem; font-weight: 800; color: var(--text-main);">${worker.name}</div>
              <div style="font-size: 0.8125rem; color: var(--brand-silver);">${worker.position} | ${company ? company.name : ''}</div>
              <div style="font-size: 0.75rem; font-family: monospace; color: var(--text-muted);">CURP: ${worker.curp}</div>
            </div>
          </div>
          <div style="text-align: right;">
            <span class="badge ${allowed ? 'badge-success' : 'badge-danger'}" style="font-size: 1rem; padding: 0.5rem 1rem;">
              ${allowed ? '✔ PERMITIDO' : '✖ DENEGADO'}
            </span>
          </div>
        </div>
        <div style="margin-top: 1rem; font-size: 0.875rem; font-weight: 700; color: ${allowed ? 'var(--status-success)' : 'var(--status-danger)'};">
          ${finalReason}
        </div>
      </div>
    `;

    setTimeout(() => {
      window.appController.render();
    }, 1500);
  }
}

window.accessControlComponent = new AccessControlComponent();
