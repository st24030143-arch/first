/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Expiration Calendar Component (Calendario de Vencimientos)
   ========================================================================== */

class CalendarComponent {
  render() {
    const data = window.store.data;

    // Collect all expiration events
    const events = [];
    data.contracts.forEach(c => {
      const comp = data.companies.find(x => x.id === c.companyId);
      events.push({
        title: `Contrato ${c.number}`,
        company: comp ? comp.name : 'N/A',
        date: c.endDate,
        type: 'Contrato',
        color: 'var(--brand-primary)'
      });
    });

    data.insurances.forEach(i => {
      const comp = data.companies.find(x => x.id === i.companyId);
      events.push({
        title: `Póliza ${i.policyNumber}`,
        company: comp ? comp.name : 'N/A',
        date: i.endDate,
        type: 'Seguro',
        color: 'var(--brand-gold)'
      });
    });

    data.documents.forEach(d => {
      const comp = data.companies.find(x => x.id === d.companyId);
      events.push({
        title: `Doc: ${d.type}`,
        company: comp ? comp.name : 'N/A',
        date: d.expiryDate,
        type: 'Documento',
        color: 'var(--status-info)'
      });
    });

    return `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <h1 style="font-size: 1.5rem; font-weight: 800; color: var(--text-main);">Calendario de Vencimientos Operativos</h1>
            <p style="color: var(--text-muted); font-size: 0.875rem;">Planificación y programación de renovaciones de contratos, seguros y licencias mineras.</p>
          </div>
          <div style="display: flex; gap: 0.5rem;">
            <span class="badge badge-info">Julio / Agosto 2026</span>
          </div>
        </div>

        <!-- Events List Timeline Card Grid -->
        <div class="glass-panel" style="padding: 1.25rem;">
          <div style="font-weight: 700; font-size: 1rem; color: var(--text-main); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
            <i data-lucide="calendar" style="color: var(--brand-gold);"></i> Próximos Eventos Críticos de Vencimiento
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem;">
            ${events.map(ev => {
              const days = window.store.calculateDaysRemaining(ev.date);
              const isExpired = days < 0;

              return `
                <div style="padding: 1rem; border-radius: 0.75rem; background: var(--bg-main); border: 1px solid var(--border-color); border-left: 4px solid ${ev.color};">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <div style="font-weight: 700; font-size: 0.875rem; color: var(--text-main);">${ev.title}</div>
                    <span class="badge ${isExpired ? 'badge-danger' : days <= 30 ? 'badge-warning' : 'badge-success'}">
                      ${isExpired ? 'VENCIDO' : `${days}d`}
                    </span>
                  </div>
                  <div style="font-size: 0.8125rem; color: var(--brand-silver); margin-top: 4px;">${ev.company}</div>
                  <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 8px; display: flex; align-items: center; gap: 0.375rem;">
                    <i data-lucide="clock" style="width:0.75rem; height:0.75rem;"></i> Vence: <strong>${ev.date}</strong> (${ev.type})
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

      </div>
    `;
  }
}

window.calendarComponent = new CalendarComponent();
