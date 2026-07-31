/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Contractors Management Component (Empresas Contratistas CRUD)
   ========================================================================== */

class ContractorsComponent {
  constructor() {
    this.selectedCategory = "ALL";
    this.selectedStatus = "ALL";
    this.searchTerm = "";
  }

  render() {
    const data = window.store.data;
    const canEdit = window.authManager.hasPermission("canEditCompanies");

    let filtered = data.companies.filter(c => {
      const matchCat = this.selectedCategory === "ALL" || c.category === this.selectedCategory;
      const matchStatus = this.selectedStatus === "ALL" || c.status === this.selectedStatus;
      const matchSearch = !this.searchTerm || 
        c.name.toLowerCase().includes(this.searchTerm.toLowerCase()) || 
        c.rfc.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        c.representative.toLowerCase().includes(this.searchTerm.toLowerCase());
      return matchCat && matchStatus && matchSearch;
    });

    const categories = [
      "Operación Minera y Exploración",
      "Mantenimiento Mecánico y Eléctrico",
      "Logística",
      "Seguridad y Medio Ambiente",
      "Servicios Generales"
    ];

    return `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        
        <!-- Action Header -->
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <h1 style="font-size: 1.5rem; font-weight: 800; color: var(--text-main);">Gestión de Empresas Contratistas</h1>
            <p style="color: var(--text-muted); font-size: 0.875rem;">Registro centralizado, estado de cumplimiento y expedientes de proveedores mineros.</p>
          </div>
          <div style="display: flex; gap: 0.75rem;">
            <button class="btn btn-secondary" onclick="window.exportEngine.exportCompanies()">
              <i data-lucide="download"></i> Exportar a Excel
            </button>
            ${canEdit ? `
              <button class="btn btn-primary" onclick="window.contractorsComponent.openCompanyModal()">
                <i data-lucide="plus-circle"></i> Registrar Nueva Empresa
              </button>
            ` : ''}
          </div>
        </div>

        <!-- Category & Filter Tabs Bar -->
        <div class="glass-panel" style="padding: 1rem; display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; justify-content: space-between;">
          
          <!-- Category Filter Pills -->
          <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
            <button class="btn btn-sm ${this.selectedCategory === 'ALL' ? 'btn-primary' : 'btn-secondary'}" onclick="window.contractorsComponent.setCategoryFilter('ALL')">Todas (${data.companies.length})</button>
            ${categories.map(cat => {
              const count = data.companies.filter(c => c.category === cat).length;
              return `<button class="btn btn-sm ${this.selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}" onclick="window.contractorsComponent.setCategoryFilter('${cat}')">${cat} (${count})</button>`;
            }).join('')}
          </div>

          <!-- Status & Search Filters -->
          <div style="display: flex; gap: 0.75rem; align-items: center;">
            <select class="form-select" style="width: 150px; font-size: 0.8125rem;" onchange="window.contractorsComponent.setStatusFilter(this.value)">
              <option value="ALL">Todos los Estados</option>
              <option value="Activo">Activo</option>
              <option value="En Revisión">En Revisión</option>
              <option value="Bloqueado">Bloqueado</option>
            </select>
            <input type="text" class="form-input" placeholder="Filtrar empresas..." style="width: 200px; font-size: 0.8125rem;" onkeyup="window.contractorsComponent.setSearchTerm(this.value)" />
          </div>

        </div>

        <!-- Contractors Table Grid -->
        <div class="table-container">
          <table class="enterprise-table">
            <thead>
              <tr>
                <th>Empresa Contratista</th>
                <th>RFC</th>
                <th>Categoría / Especialidad</th>
                <th>Representante Legal</th>
                <th>Contacto</th>
                <th>Estatus</th>
                <th>Fecha Alta</th>
                <th style="text-align: right;">Acciones</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.length === 0 ? `<tr><td colspan="8" style="text-align:center; padding: 2rem; color: var(--text-muted);">No se encontraron empresas con los filtros aplicados.</td></tr>` : ''}
              ${filtered.map(c => `
                <tr>
                  <td>
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                      <img src="${c.logo || 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=80&auto=format&fit=crop&q=60'}" style="width: 2.25rem; height: 2.25rem; border-radius: 0.375rem; object-fit: cover; border: 1px solid var(--border-color);" />
                      <div>
                        <div style="font-weight: 700; color: var(--text-main); font-size: 0.875rem;">${c.name}</div>
                        <div style="font-size: 0.6875rem; color: var(--text-muted);">${c.address}</div>
                      </div>
                    </div>
                  </td>
                  <td><span style="font-family: monospace; font-weight: 600; font-size: 0.8125rem;">${c.rfc}</span></td>
                  <td>
                    <div style="font-weight: 600; font-size: 0.8125rem;">${c.category}</div>
                    <div style="font-size: 0.6875rem; color: var(--brand-silver);">${c.subcategory}</div>
                  </td>
                  <td>${c.representative}</td>
                  <td>
                    <div style="font-size: 0.75rem;"><i data-lucide="mail" style="width:0.75rem; height:0.75rem; display:inline;"></i> ${c.email}</div>
                    <div style="font-size: 0.75rem; color: var(--text-muted);"><i data-lucide="phone" style="width:0.75rem; height:0.75rem; display:inline;"></i> ${c.phone}</div>
                  </td>
                  <td>
                    <span class="badge ${c.status === 'Activo' ? 'badge-success' : c.status === 'Bloqueado' ? 'badge-danger' : 'badge-warning'}">
                      ${c.status}
                    </span>
                  </td>
                  <td><span style="font-size: 0.75rem;">${c.createdAt}</span></td>
                  <td style="text-align: right;">
                    <div style="display: flex; gap: 0.375rem; justify-content: flex-end;">
                      <button class="btn btn-secondary btn-sm" title="Ver Expediente Tabulado" onclick="window.contractorsComponent.openDetailDrawer('${c.id}')">
                        <i data-lucide="eye"></i> Expediente
                      </button>
                      ${canEdit ? `
                        <button class="btn btn-secondary btn-sm" title="Editar Empresa" onclick="window.contractorsComponent.openCompanyModal('${c.id}')">
                          <i data-lucide="edit"></i>
                        </button>
                      ` : ''}
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

      </div>

      <!-- Company Edit/Create Modal Container -->
      <div id="companyModalContainer"></div>

      <!-- Contractor Tabbed Detail Modal -->
      <div id="contractorDetailModalContainer"></div>
    `;
  }

  setCategoryFilter(cat) {
    this.selectedCategory = cat;
    window.appController.render();
  }
  setStatusFilter(st) {
    this.selectedStatus = st;
    window.appController.render();
  }
  setSearchTerm(term) {
    this.searchTerm = term;
    window.appController.render();
  }

  openCompanyModal(companyId = null) {
    const isEdit = !!companyId;
    const company = isEdit ? window.store.data.companies.find(c => c.id === companyId) : {
      name: "", rfc: "", representative: "", email: "", phone: "", address: "", category: "Operación Minera y Exploración", subcategory: "", status: "Activo", notes: ""
    };

    const modalHtml = `
      <div class="modal-overlay active" id="companyModal">
        <div class="modal-content">
          <div style="padding: 1.25rem; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
            <div style="font-weight: 700; font-size: 1.125rem; color: var(--text-main);">
              ${isEdit ? 'Editar Empresa Contratista' : 'Registrar Nueva Empresa Contratista'}
            </div>
            <button class="btn btn-secondary btn-sm" onclick="document.getElementById('companyModal').remove()">&times;</button>
          </div>
          <form onsubmit="window.contractorsComponent.saveCompany(event, '${companyId || ''}')" style="padding: 1.5rem;">
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Nombre o Razón Social *</label>
                <input type="text" id="compName" class="form-input" required value="${company.name}" />
              </div>
              <div class="form-group">
                <label class="form-label">RFC (Registro Federal de Contribuyentes) *</label>
                <input type="text" id="compRfc" class="form-input" required value="${company.rfc}" style="font-family: monospace;" />
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Representante Legal *</label>
                <input type="text" id="compRep" class="form-input" required value="${company.representative}" />
              </div>
              <div class="form-group">
                <label class="form-label">Correo Electrónico Oficial *</label>
                <input type="email" id="compEmail" class="form-input" required value="${company.email}" />
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Teléfono de Contacto *</label>
                <input type="text" id="compPhone" class="form-input" required value="${company.phone}" />
              </div>
              <div class="form-group">
                <label class="form-label">Estatus de Empresa</label>
                <select id="compStatus" class="form-select">
                  <option value="Activo" ${company.status === 'Activo' ? 'selected' : ''}>Activo</option>
                  <option value="En Revisión" ${company.status === 'En Revisión' ? 'selected' : ''}>En Revisión</option>
                  <option value="Bloqueado" ${company.status === 'Bloqueado' ? 'selected' : ''}>Bloqueado</option>
                </select>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Categoría Minera *</label>
                <select id="compCat" class="form-select">
                  <option value="Operación Minera y Exploración" ${company.category === 'Operación Minera y Exploración' ? 'selected' : ''}>Operación Minera y Exploración</option>
                  <option value="Mantenimiento Mecánico y Eléctrico" ${company.category === 'Mantenimiento Mecánico y Eléctrico' ? 'selected' : ''}>Mantenimiento Mecánico y Eléctrico</option>
                  <option value="Logística" ${company.category === 'Logística' ? 'selected' : ''}>Logística</option>
                  <option value="Seguridad y Medio Ambiente" ${company.category === 'Seguridad y Medio Ambiente' ? 'selected' : ''}>Seguridad y Medio Ambiente</option>
                  <option value="Servicios Generales" ${company.category === 'Servicios Generales' ? 'selected' : ''}>Servicios Generales</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Especialidad / Subcategoría</label>
                <input type="text" id="compSubcat" class="form-input" placeholder="ej. Perforación diamante, Soldadura..." value="${company.subcategory || ''}" />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Dirección Fiscal / Operativa</label>
              <input type="text" id="compAddress" class="form-input" value="${company.address || ''}" />
            </div>

            <div class="form-group">
              <label class="form-label">Observaciones y Comentarios</label>
              <textarea id="compNotes" class="form-textarea" rows="3">${company.notes || ''}</textarea>
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.5rem;">
              <button type="button" class="btn btn-secondary" onclick="document.getElementById('companyModal').remove()">Cancelar</button>
              <button type="submit" class="btn btn-primary">Guardar Empresa</button>
            </div>

          </form>
        </div>
      </div>
    `;

    document.getElementById("companyModalContainer").innerHTML = modalHtml;
  }

  saveCompany(e, id) {
    e.preventDefault();
    const payload = {
      name: document.getElementById("compName").value,
      rfc: document.getElementById("compRfc").value,
      representative: document.getElementById("compRep").value,
      email: document.getElementById("compEmail").value,
      phone: document.getElementById("compPhone").value,
      status: document.getElementById("compStatus").value,
      category: document.getElementById("compCat").value,
      subcategory: document.getElementById("compSubcat").value,
      address: document.getElementById("compAddress").value,
      notes: document.getElementById("compNotes").value
    };

    if (id) {
      window.store.updateCompany(id, payload, window.authManager.currentUser.name);
    } else {
      window.store.addCompany(payload, window.authManager.currentUser.name);
    }

    document.getElementById("companyModal").remove();
    window.appController.render();
  }

  openDetailDrawer(companyId) {
    const comp = window.store.data.companies.find(c => c.id === companyId);
    if (!comp) return;

    const contracts = window.store.data.contracts.filter(c => c.companyId === companyId);
    const docs = window.store.data.documents.filter(d => d.companyId === companyId);
    const insurances = window.store.data.insurances.filter(i => i.companyId === companyId);
    const workers = window.store.data.workers.filter(w => w.companyId === companyId);

    const drawerHtml = `
      <div class="modal-overlay active" id="contractorDetailModal">
        <div class="modal-content" style="max-width: 900px;">
          <div style="padding: 1.25rem; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; background: var(--bg-main);">
            <div style="display: flex; align-items: center; gap: 1rem;">
              <img src="${comp.logo || 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=80&auto=format&fit=crop&q=60'}" style="width: 3rem; height: 3rem; border-radius: 0.5rem; object-fit: cover;" />
              <div>
                <div style="font-weight: 800; font-size: 1.25rem; color: var(--text-main);">${comp.name}</div>
                <div style="font-size: 0.75rem; color: var(--text-muted); font-family: monospace;">RFC: ${comp.rfc} | ${comp.category}</div>
              </div>
            </div>
            <button class="btn btn-secondary btn-sm" onclick="document.getElementById('contractorDetailModal').remove()">&times;</button>
          </div>

          <div style="padding: 1.5rem;">
            <!-- Tabs -->
            <div style="display: flex; gap: 0.5rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.75rem; margin-bottom: 1.25rem;">
              <span class="badge badge-info">Expediente Centralizado</span>
              <span class="badge ${comp.status === 'Activo' ? 'badge-success' : 'badge-danger'}">Estatus: ${comp.status}</span>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem;">
              
              <!-- Left Column: Info & Summary -->
              <div style="display: flex; flex-direction: column; gap: 1rem;">
                <div class="glass-panel" style="padding: 1rem;">
                  <div style="font-weight: 700; font-size: 0.875rem; margin-bottom: 0.5rem; color: var(--brand-gold);">Información de Contacto</div>
                  <div style="font-size: 0.8125rem;"><strong>Representante:</strong> ${comp.representative}</div>
                  <div style="font-size: 0.8125rem;"><strong>Correo:</strong> ${comp.email}</div>
                  <div style="font-size: 0.8125rem;"><strong>Teléfono:</strong> ${comp.phone}</div>
                  <div style="font-size: 0.8125rem;"><strong>Dirección:</strong> ${comp.address}</div>
                </div>

                <div class="glass-panel" style="padding: 1rem;">
                  <div style="font-weight: 700; font-size: 0.875rem; margin-bottom: 0.5rem; color: var(--brand-primary);">Contratos Vigentes (${contracts.length})</div>
                  ${contracts.map(cnt => `
                    <div style="font-size: 0.75rem; padding: 0.5rem; background: var(--bg-main); border-radius: 0.375rem; margin-bottom: 0.375rem;">
                      <strong>${cnt.number}</strong> | Vence: ${cnt.endDate} | <span class="badge ${cnt.status === 'Activo' ? 'badge-success' : 'badge-warning'}">${cnt.status}</span>
                    </div>
                  `).join('')}
                </div>
              </div>

              <!-- Right Column: Documents & Insurance -->
              <div style="display: flex; flex-direction: column; gap: 1rem;">
                <div class="glass-panel" style="padding: 1rem;">
                  <div style="font-weight: 700; font-size: 0.875rem; margin-bottom: 0.5rem; color: var(--status-success);">Pólizas de Seguro (${insurances.length})</div>
                  ${insurances.map(ins => `
                    <div style="font-size: 0.75rem; padding: 0.5rem; background: var(--bg-main); border-radius: 0.375rem; margin-bottom: 0.375rem;">
                      ${ins.insurer} (${ins.policyNumber}) - <span class="badge ${ins.status === 'Vigente' ? 'badge-success' : 'badge-danger'}">${ins.status}</span>
                    </div>
                  `).join('')}
                </div>

                <div class="glass-panel" style="padding: 1rem;">
                  <div style="font-weight: 700; font-size: 0.875rem; margin-bottom: 0.5rem; color: var(--status-info);">Personal Registrado (${workers.length})</div>
                  ${workers.map(w => `
                    <div style="font-size: 0.75rem; padding: 0.5rem; background: var(--bg-main); border-radius: 0.375rem; margin-bottom: 0.375rem;">
                      ${w.name} (${w.position}) - <span class="badge ${w.status === 'Permitido' ? 'badge-success' : 'badge-danger'}">${w.status}</span>
                    </div>
                  `).join('')}
                </div>
              </div>

            </div>

          </div>

          <div style="padding: 1rem; border-top: 1px solid var(--border-color); background: var(--bg-main); text-align: right; border-radius: 0 0 1rem 1rem;">
            <button class="btn btn-secondary" onclick="document.getElementById('contractorDetailModal').remove()">Cerrar Expediente</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("contractorDetailModalContainer").innerHTML = drawerHtml;
  }
}

window.contractorsComponent = new ContractorsComponent();
