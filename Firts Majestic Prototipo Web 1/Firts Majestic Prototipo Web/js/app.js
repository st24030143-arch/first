/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Main Application SPA Controller Wireup
   ========================================================================== */

class AppController {
  constructor() {
    this.currentRoute = "dashboard";
    this.initGlobalListeners();
  }

  init() {
    this.render();
    // Subscribe to store updates
    window.store.subscribe(() => {
      this.render();
    });
  }

  navigate(routeId) {
    this.currentRoute = routeId;
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleTheme() {
    document.body.classList.toggle("light-theme");
  }

  toggleNotificationsMenu() {
    const menu = document.getElementById("notificationsDropdown");
    if (menu) {
      menu.style.display = menu.style.display === "none" ? "block" : "none";
    }
  }

  handleGlobalSearch(query) {
    const dropdown = document.getElementById("searchResultsDropdown");
    if (!dropdown) return;

    if (!query || query.trim().length < 2) {
      dropdown.style.display = "none";
      return;
    }

    const q = query.toLowerCase().trim();
    const data = window.store.data;

    const matchedCompanies = data.companies.filter(c => c.name.toLowerCase().includes(q) || c.rfc.toLowerCase().includes(q) || c.representative.toLowerCase().includes(q));
    const matchedContracts = data.contracts.filter(c => c.number.toLowerCase().includes(q));
    const matchedWorkers = data.workers.filter(w => w.name.toLowerCase().includes(q) || w.curp.toLowerCase().includes(q));
    const matchedDocs = data.documents.filter(d => d.type.toLowerCase().includes(q) || d.number.toLowerCase().includes(q));

    let html = "";

    if (matchedCompanies.length > 0) {
      html += `<div style="font-size: 0.6875rem; font-weight: 700; color: var(--brand-gold); text-transform: uppercase; padding: 4px 8px;">Empresas (${matchedCompanies.length})</div>`;
      matchedCompanies.forEach(c => {
        html += `<div style="padding: 6px 8px; font-size: 0.8125rem; border-radius: 4px; cursor: pointer; color: var(--text-main);" onclick="window.appController.navigate('contractors'); window.contractorsComponent.openDetailDrawer('${c.id}')">🏢 <strong>${c.name}</strong> <span style="font-size:0.6875rem; color:var(--text-muted);">(${c.rfc})</span></div>`;
      });
    }

    if (matchedContracts.length > 0) {
      html += `<div style="font-size: 0.6875rem; font-weight: 700; color: var(--brand-primary); text-transform: uppercase; padding: 4px 8px; margin-top: 6px;">Contratos (${matchedContracts.length})</div>`;
      matchedContracts.forEach(cnt => {
        html += `<div style="padding: 6px 8px; font-size: 0.8125rem; border-radius: 4px; cursor: pointer; color: var(--text-main);" onclick="window.appController.navigate('contracts')">📄 <strong>${cnt.number}</strong> <span style="font-size:0.6875rem; color:var(--text-muted);">$${cnt.amount} ${cnt.currency}</span></div>`;
      });
    }

    if (matchedWorkers.length > 0) {
      html += `<div style="font-size: 0.6875rem; font-weight: 700; color: var(--status-success); text-transform: uppercase; padding: 4px 8px; margin-top: 6px;">Trabajadores (${matchedWorkers.length})</div>`;
      matchedWorkers.forEach(w => {
        html += `<div style="padding: 6px 8px; font-size: 0.8125rem; border-radius: 4px; cursor: pointer; color: var(--text-main);" onclick="window.appController.navigate('personnel')">👷 <strong>${w.name}</strong> <span style="font-size:0.6875rem; color:var(--text-muted);">${w.position}</span></div>`;
      });
    }

    if (!html) {
      html = `<div style="padding: 1rem; text-align: center; font-size: 0.8125rem; color: var(--text-muted);">Sin resultados para "${query}".</div>`;
    }

    dropdown.innerHTML = html;
    dropdown.style.display = "block";
  }

  openAiAssistantModal(customPrompt = "") {
    window.aiAssistantModalComponent.toggleModal();
    if (customPrompt) {
      window.aiAssistantModalComponent.sendPrompt(customPrompt);
    }
  }

  initGlobalListeners() {
    // Keyboard shortcut Ctrl+K for Global Search Focus
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        const searchInput = document.getElementById("globalSearchInput");
        if (searchInput) searchInput.focus();
      }
    });

    // Close dropdowns on outside click
    document.addEventListener("click", (e) => {
      const searchBox = document.getElementById("globalSearchInput");
      const searchDropdown = document.getElementById("searchResultsDropdown");
      if (searchDropdown && searchBox && !searchBox.contains(e.target) && !searchDropdown.contains(e.target)) {
        searchDropdown.style.display = "none";
      }

      const notifBtn = e.target.closest("button");
      const notifDropdown = document.getElementById("notificationsDropdown");
      if (notifDropdown && notifDropdown.style.display === "block" && (!notifBtn || !notifBtn.onclick || !notifBtn.onclick.toString().includes("toggleNotificationsMenu"))) {
        notifDropdown.style.display = "none";
      }
    });
  }

  render() {
    const appContainer = document.getElementById("app");
    if (!appContainer) return;

    let contentHtml = "";
    switch (this.currentRoute) {
      case "dashboard":
        contentHtml = window.dashboardComponent.render();
        break;
      case "contractors":
        contentHtml = window.contractorsComponent.render();
        break;
      case "contracts":
        contentHtml = window.contractsComponent.render();
        break;
      case "documents":
        contentHtml = window.documentsComponent.render();
        break;
      case "insurance":
        contentHtml = window.insuranceComponent.render();
        break;
      case "personnel":
        contentHtml = window.personnelComponent.render();
        break;
      case "access":
        contentHtml = window.accessControlComponent.render();
        break;
      case "calendar":
        contentHtml = window.calendarComponent.render();
        break;
      case "bulk":
        contentHtml = window.bulkUploadComponent.render();
        break;
      case "audit":
        contentHtml = window.auditComponent.render();
        break;
      default:
        contentHtml = window.dashboardComponent.render();
    }

    appContainer.innerHTML = `
      ${window.sidebarComponent.render(this.currentRoute)}
      <div style="margin-left: 260px; min-height: 100vh; display: flex; flex-direction: column;">
        ${window.navbarComponent.render()}
        <main class="main-content" style="padding: 1.5rem; flex-grow: 1;">
          ${contentHtml}
        </main>
      </div>
      ${window.aiAssistantModalComponent.render()}
    `;

    // Initialize icons and charts after DOM injection
    if (window.lucide) {
      window.lucide.createIcons();
    }
    if (this.currentRoute === "dashboard") {
      setTimeout(() => {
        window.dashboardComponent.initCharts();
      }, 50);
    }
  }
}

window.appController = new AppController();
document.addEventListener("DOMContentLoaded", () => {
  window.appController.init();
});
