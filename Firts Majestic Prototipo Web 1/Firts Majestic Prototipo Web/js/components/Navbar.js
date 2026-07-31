/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Top Header Navigation Bar with Global Search & Role Switcher
   ========================================================================== */

class NavbarComponent {
  render() {
    const unreadCount = window.store.data.notifications.filter(n => !n.read).length;
    const currentRole = window.authManager.currentRole;
    const rolesList = window.authManager.getRolesList();

    return `
      <header class="topbar glass-panel" style="position: sticky; top: 0; z-index: 30; padding: 0.75rem 1.5rem; display: flex; align-items: center; justify-content: space-between; border-radius: 0; border-x: 0; border-t: 0;">
        
        <!-- Search Engine Input -->
        <div style="position: relative; width: 380px;">
          <i data-lucide="search" style="position: absolute; left: 0.75rem; top: 50%; transform: translateY(-50%); width: 1.125rem; height: 1.125rem; color: var(--text-muted);"></i>
          <input 
            type="text" 
            id="globalSearchInput"
            class="form-input" 
            placeholder="Buscar por Empresa, RFC, Contrato, Empleado, RFC..." 
            style="padding-left: 2.5rem; padding-right: 2.5rem; font-size: 0.8125rem; background: rgba(15, 23, 42, 0.4);"
            onkeyup="window.appController.handleGlobalSearch(this.value)"
          />
          <span style="position: absolute; right: 0.75rem; top: 50%; transform: translateY(-50%); font-size: 0.6875rem; padding: 2px 6px; background: var(--bg-card-hover); border-radius: 4px; color: var(--text-muted);">Ctrl+K</span>
          
          <!-- Instant Search Results Dropdown -->
          <div id="searchResultsDropdown" class="glass-panel" style="display: none; position: absolute; top: 110%; left: 0; right: 0; max-height: 400px; overflow-y: auto; z-index: 50; padding: 0.5rem; box-shadow: var(--shadow-lg);"></div>
        </div>

        <!-- Right Side Utilities -->
        <div style="display: flex; align-items: center; gap: 1.25rem;">
          
          <!-- Role Switcher -->
          <div style="display: flex; align-items: center; gap: 0.5rem; background: var(--bg-card); padding: 0.375rem 0.75rem; border-radius: 0.5rem; border: 1px solid var(--border-color);">
            <i data-lucide="shield-check" style="width: 1rem; height: 1rem; color: var(--brand-gold);"></i>
            <span style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted);">Rol:</span>
            <select class="form-select" style="padding: 0.125rem 0.375rem; font-size: 0.75rem; border: none; background: transparent; font-weight: 700; color: var(--brand-primary); cursor: pointer;" onchange="window.authManager.setRole(this.value)">
              ${rolesList.map(role => `<option value="${role}" ${role === currentRole ? 'selected' : ''}>${role}</option>`).join('')}
            </select>
          </div>

          <!-- Notification Bell -->
          <div style="position: relative;">
            <button class="btn btn-secondary btn-sm" style="position: relative; padding: 0.5rem;" onclick="window.appController.toggleNotificationsMenu()">
              <i data-lucide="bell" style="width: 1.125rem; height: 1.125rem;"></i>
              ${unreadCount > 0 ? `<span class="badge badge-danger pulse-badge" style="position: absolute; top: -4px; right: -4px; padding: 2px 5px; font-size: 0.625rem;">${unreadCount}</span>` : ''}
            </button>

            <!-- Notifications Dropdown -->
            <div id="notificationsDropdown" class="glass-panel" style="display: none; position: absolute; right: 0; top: 120%; width: 340px; z-index: 50; padding: 1rem; box-shadow: var(--shadow-lg);">
              <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 0.5rem; border-bottom: 1px solid var(--border-color); margin-bottom: 0.75rem;">
                <span style="font-weight: 700; font-size: 0.875rem;">Centro de Notificaciones</span>
                <span class="badge badge-info">${unreadCount} Nuevas</span>
              </div>
              <div style="max-height: 280px; overflow-y: auto; display: flex; flex-direction: column; gap: 0.625rem;">
                ${window.store.data.notifications.map(n => `
                  <div style="padding: 0.625rem; border-radius: 0.5rem; background: var(--bg-main); border-left: 3px solid ${n.severity === 'danger' ? 'var(--status-danger)' : 'var(--status-warning)'}; font-size: 0.75rem;">
                    <div style="font-weight: 700; color: var(--text-main); margin-bottom: 2px;">${n.title}</div>
                    <div style="color: var(--text-muted);">${n.message}</div>
                    <div style="font-size: 0.625rem; color: var(--brand-silver); margin-top: 4px;">${n.timestamp}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Theme Switcher -->
          <button class="btn btn-secondary btn-sm" style="padding: 0.5rem;" onclick="window.appController.toggleTheme()">
            <i data-lucide="sun-moon" style="width: 1.125rem; height: 1.125rem;"></i>
          </button>

          <!-- User Profile -->
          <div style="display: flex; align-items: center; gap: 0.75rem; border-left: 1px solid var(--border-color); padding-left: 1rem;">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=60" style="width: 2rem; height: 2rem; border-radius: 9999px; border: 2px solid var(--brand-gold);" />
            <div style="display: flex; flex-direction: column;">
              <span style="font-size: 0.8125rem; font-weight: 700; color: var(--text-main);">${window.authManager.currentUser.name}</span>
              <span style="font-size: 0.6875rem; color: var(--brand-gold); font-weight: 600;">${currentRole}</span>
            </div>
          </div>

        </div>
      </header>
    `;
  }
}

window.navbarComponent = new NavbarComponent();
