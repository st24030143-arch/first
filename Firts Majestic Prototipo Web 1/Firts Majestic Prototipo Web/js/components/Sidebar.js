/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Sidebar Navigation Component
   ========================================================================== */

class SidebarComponent {
  render(activeRoute = "dashboard") {
    const navItems = [
      { id: "dashboard", label: "Dashboard Ejecutivo", icon: "layout-dashboard" },
      { id: "contractors", label: "Empresas Contratistas", icon: "building-2" },
      { id: "contracts", label: "Contratos & Kanban", icon: "file-text" },
      { id: "documents", label: "Expediente Digital PDF", icon: "folder-archive" },
      { id: "insurance", label: "Seguros & Pólizas", icon: "shield-alert" },
      { id: "personnel", label: "Personal & DC-3", icon: "users" },
      { id: "access", label: "Control de Accesos", icon: "qr-code" },
      { id: "calendar", label: "Calendario Vencimientos", icon: "calendar" },
      { id: "bulk", label: "Carga Masiva Excel", icon: "file-spreadsheet" },
      { id: "audit", label: "Bitácora Auditoría", icon: "history" }
    ];

    return `
      <aside class="sidebar" style="width: 260px; background: var(--bg-sidebar); border-right: 1px solid var(--border-color); display: flex; flex-direction: column; height: 100vh; position: fixed; left: 0; top: 0; z-index: 40;">
        
        <!-- Logo & Corporate Header -->
        <div style="padding: 1.25rem; border-bottom: 1px solid var(--border-color); display: flex; align-items: center; gap: 0.75rem;">
          <div style="width: 2.25rem; height: 2.25rem; background: linear-gradient(135deg, #f59e0b, #d97706); border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; color: white; font-weight: 900; font-size: 1.125rem; box-shadow: 0 4px 10px rgba(245, 158, 11, 0.4);">
            FM
          </div>
          <div>
            <div style="font-weight: 800; font-size: 0.9375rem; letter-spacing: -0.02em; color: var(--text-main);">FIRST MAJESTIC</div>
            <div style="font-size: 0.6875rem; color: var(--brand-gold); font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">Contractor System</div>
          </div>
        </div>

        <!-- Navigation Menu Links -->
        <nav style="flex-grow: 1; padding: 1rem 0.75rem; display: flex; flex-direction: column; gap: 0.25rem; overflow-y: auto;">
          <div style="font-size: 0.6875rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; padding: 0.5rem 0.75rem;">Módulos Principales</div>
          
          ${navItems.map(item => {
            const isActive = activeRoute === item.id;
            return `
              <button 
                onclick="window.appController.navigate('${item.id}')"
                style="display: flex; align-items: center; gap: 0.75rem; width: 100%; padding: 0.625rem 0.875rem; border-radius: 0.5rem; border: none; font-size: 0.8125rem; font-weight: 600; cursor: pointer; text-align: left; transition: all 0.2s ease; ${isActive ? 'background: var(--brand-primary); color: #ffffff; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);' : 'background: transparent; color: var(--text-muted); hover:background: var(--bg-card-hover);'}"
              >
                <i data-lucide="${item.icon}" style="width: 1.125rem; height: 1.125rem; ${isActive ? 'color: white' : 'color: var(--text-muted)'}"></i>
                <span>${item.label}</span>
              </button>
            `;
          }).join('')}
        </nav>

        <!-- AI Assistant Banner inside Sidebar -->
        <div style="padding: 1rem; border-top: 1px solid var(--border-color); background: rgba(30, 41, 59, 0.4);">
          <button 
            onclick="window.appController.openAiAssistantModal()"
            style="width: 100%; padding: 0.75rem; background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2)); border: 1px solid rgba(139, 92, 246, 0.4); border-radius: 0.75rem; color: var(--text-main); font-size: 0.75rem; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 0.625rem;"
          >
            <div style="width: 1.75rem; height: 1.75rem; background: #8b5cf6; border-radius: 0.375rem; display: flex; align-items: center; justify-content: center; color: white;">
              <i data-lucide="sparkles" style="width: 1rem; height: 1rem;"></i>
            </div>
            <div style="text-align: left;">
              <div>Asistente IA Gemini</div>
              <div style="font-size: 0.625rem; color: var(--text-muted); font-weight: 400;">Auditoría en tiempo real</div>
            </div>
          </button>
        </div>

      </aside>
    `;
  }
}

window.sidebarComponent = new SidebarComponent();
