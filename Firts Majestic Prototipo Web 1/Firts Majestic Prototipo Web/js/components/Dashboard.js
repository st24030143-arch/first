/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Executive Dashboard Component with Charts & Mining Operations Map
   ========================================================================== */

class DashboardComponent {
  render() {
    const m = window.store.getDashboardMetrics();
    const data = window.store.data;

    return `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        
        <!-- Header Banner -->
        <div class="glass-panel" style="padding: 1.5rem; background: linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 41, 59, 0.9)), url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1200&auto=format&fit=crop&q=80') center/cover; position: relative; overflow: hidden; border-left: 5px solid var(--brand-gold);">
          <div style="display: flex; justify-content: space-between; align-items: flex-end;">
            <div>
              <div class="badge badge-info" style="margin-bottom: 0.5rem;"><i data-lucide="radio"></i> Control Operativo Minero en Tiempo Real</div>
              <h1 style="font-size: 1.75rem; font-weight: 800; color: #ffffff;">Dashboard Ejecutivo de Contratistas</h1>
              <p style="color: var(--brand-silver); font-size: 0.875rem; max-width: 650px; margin-top: 0.25rem;">
                Supervisión centralizada de contratistas, cumplimiento de normatividad NOM-023-STPS, seguros de riesgo minero y vigencia contractual para First Majestic Silver Corp.
              </p>
            </div>
            <div style="display: flex; gap: 0.75rem;">
              <button class="btn btn-gold btn-sm" onclick="window.exportEngine.printPDFReport('Dashboard Executive Summary', document.getElementById('dashboardMetricsGrid').outerHTML)">
                <i data-lucide="printer"></i> Imprimir Reporte
              </button>
              <button class="btn btn-primary btn-sm" onclick="window.appController.openAiAssistantModal('Genera un reporte ejecutivo de riesgos para la junta directiva')">
                <i data-lucide="sparkles"></i> Analizar con IA
              </button>
            </div>
          </div>
        </div>

        <!-- 10 KPI Stat Cards Grid -->
        <div id="dashboardMetricsGrid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
          
          <div class="stat-card info glow-hover">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 600;">Total Empresas</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: var(--text-main); margin-top: 4px;">${m.totalCompanies}</div>
            <div style="font-size: 0.6875rem; color: var(--status-info); margin-top: 4px;">En 5 Categorías</div>
          </div>

          <div class="stat-card success glow-hover">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 600;">Contratos Activos</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: var(--status-success); margin-top: 4px;">${m.activeContracts}</div>
            <div style="font-size: 0.6875rem; color: var(--text-muted); margin-top: 4px;">Cumplimiento 100%</div>
          </div>

          <div class="stat-card warning glow-hover">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 600;">Por Vencer (&lt;30d)</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: var(--status-warning); margin-top: 4px;">${m.expiringContracts}</div>
            <div style="font-size: 0.6875rem; color: var(--status-warning); margin-top: 4px;">Atención requerida</div>
          </div>

          <div class="stat-card danger glow-hover">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 600;">Contratos Vencidos</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: var(--status-danger); margin-top: 4px;">${m.expiredContracts}</div>
            <div style="font-size: 0.6875rem; color: var(--status-danger); margin-top: 4px;">Acción inmediata</div>
          </div>

          <div class="stat-card danger glow-hover">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 600;">Empresas Bloqueadas</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: var(--status-danger); margin-top: 4px;">${m.blockedCompanies}</div>
            <div style="font-size: 0.6875rem; color: var(--status-danger); margin-top: 4px;">Acceso denegado</div>
          </div>

          <div class="stat-card warning glow-hover">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 600;">Documentos Pendientes</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: var(--status-warning); margin-top: 4px;">${m.pendingDocs}</div>
            <div style="font-size: 0.6875rem; color: var(--text-muted); margin-top: 4px;">Expedientes incompletos</div>
          </div>

          <div class="stat-card danger glow-hover">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 600;">Seguros Vencidos</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: var(--status-danger); margin-top: 4px;">${m.expiredInsurances}</div>
            <div style="font-size: 0.6875rem; color: var(--status-danger); margin-top: 4px;">Riesgo alto en mina</div>
          </div>

          <div class="stat-card warning glow-hover">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 600;">DC-3 Pendientes</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: var(--status-warning); margin-top: 4px;">${m.pendingTrainings}</div>
            <div style="font-size: 0.6875rem; color: var(--text-muted); margin-top: 4px;">Capacitación STPS</div>
          </div>

          <div class="stat-card success glow-hover">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 600;">Accesos Activos</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: var(--status-success); margin-top: 4px;">${m.activeAccesses}</div>
            <div style="font-size: 0.6875rem; color: var(--status-success); margin-top: 4px;">Ingresos autorizados</div>
          </div>

          <div class="stat-card danger glow-hover">
            <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: 600;">Accesos Bloqueados</div>
            <div style="font-size: 1.75rem; font-weight: 800; color: var(--status-danger); margin-top: 4px;">${m.blockedAccesses}</div>
            <div style="font-size: 0.6875rem; color: var(--status-danger); margin-top: 4px;">Rechazos en garita</div>
          </div>

        </div>

        <!-- Interactive Mining Operations Map & Visual Charts Grid -->
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem;">
          
          <!-- Interactive Mining Operations Map Card -->
          <div class="glass-panel" style="padding: 1.25rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
              <div style="font-weight: 700; font-size: 1rem; color: var(--text-main); display: flex; align-items: center; gap: 0.5rem;">
                <i data-lucide="map-pin" style="color: var(--brand-gold);"></i> Mapa Operativo de Unidades Mineras First Majestic
              </div>
              <span class="badge badge-info">5 Unidades Monitoreadas</span>
            </div>

            <!-- Simulated SVG Interactive Map -->
            <div style="position: relative; width: 100%; height: 320px; background: rgba(15, 23, 42, 0.7); border-radius: 0.75rem; border: 1px solid var(--border-color); overflow: hidden; display: flex; align-items: center; justify-content: center;">
              
              <svg width="100%" height="100%" viewBox="0 0 800 400" style="opacity: 0.3;">
                <path d="M150,80 Q300,40 500,100 T750,200 T400,380 T100,250 Z" fill="#1e293b" stroke="#3b82f6" stroke-width="2" stroke-dasharray="4,4" />
                <path d="M200,120 Q350,90 450,150 T650,220" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="2,2" />
              </svg>

              <!-- Map Pins for Units -->
              <div class="map-pin" style="position: absolute; top: 35%; left: 25%;" onclick="alert('Mina San Dimas (Tayoltita, Dgo)\nContratistas Activos: 18\nCumplimiento: 94%')">
                <div style="background: var(--status-success); color: white; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; box-shadow: var(--shadow-md);">
                  📍 Mina San Dimas (18 Contratistas)
                </div>
              </div>

              <div class="map-pin" style="position: absolute; top: 20%; left: 55%;" onclick="alert('Mina Santa Elena (Baniachi, Son)\nContratistas Activos: 12\nCumplimiento: 88%')">
                <div style="background: var(--status-warning); color: white; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; box-shadow: var(--shadow-md);">
                  📍 Mina Santa Elena (12 Contratistas)
                </div>
              </div>

              <div class="map-pin" style="position: absolute; top: 60%; left: 65%;" onclick="alert('Mina La Encantada (Coahuila)\nContratistas Activos: 9\nCumplimiento: 78%')">
                <div style="background: var(--status-danger); color: white; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; box-shadow: var(--shadow-md);">
                  📍 Mina La Encantada (9 Contratistas)
                </div>
              </div>

              <div class="map-pin" style="position: absolute; top: 68%; left: 35%;" onclick="alert('Planta San Martín (Jalisco)\nContratistas Activos: 6\nCumplimiento: 98%')">
                <div style="background: var(--status-success); color: white; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; box-shadow: var(--shadow-md);">
                  📍 Planta San Martín (6 Contratistas)
                </div>
              </div>

            </div>
          </div>

          <!-- Chart 1: Categories Breakdown -->
          <div class="glass-panel" style="padding: 1.25rem; display: flex; flex-direction: column;">
            <div style="font-weight: 700; font-size: 0.9375rem; color: var(--text-main); margin-bottom: 1rem;">
              Empresas por Categoría Minera
            </div>
            <div style="position: relative; flex-grow: 1; min-height: 240px;">
              <canvas id="chartCategoryCanvas"></canvas>
            </div>
          </div>

        </div>

        <!-- Secondary Charts Row -->
        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1.5rem;">
          
          <!-- Chart 2: Contracts per Month -->
          <div class="glass-panel" style="padding: 1.25rem;">
            <div style="font-weight: 700; font-size: 0.875rem; color: var(--text-main); margin-bottom: 0.75rem;">
              Monto de Contratos por Mes ($ USD)
            </div>
            <div style="position: relative; height: 220px;">
              <canvas id="chartContractsCanvas"></canvas>
            </div>
          </div>

          <!-- Chart 3: Document Compliance -->
          <div class="glass-panel" style="padding: 1.25rem;">
            <div style="font-weight: 700; font-size: 0.875rem; color: var(--text-main); margin-bottom: 0.75rem;">
              Estado de Expedientes Digitales
            </div>
            <div style="position: relative; height: 220px;">
              <canvas id="chartDocsCanvas"></canvas>
            </div>
          </div>

          <!-- Chart 4: Insurance Policies -->
          <div class="glass-panel" style="padding: 1.25rem;">
            <div style="font-weight: 700; font-size: 0.875rem; color: var(--text-main); margin-bottom: 0.75rem;">
              Vigencia de Pólizas de Seguro
            </div>
            <div style="position: relative; height: 220px;">
              <canvas id="chartInsuranceCanvas"></canvas>
            </div>
          </div>

        </div>

        <!-- Recent Audit Log Feed -->
        <div class="glass-panel" style="padding: 1.25rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
            <div style="font-weight: 700; font-size: 1rem; color: var(--text-main); display: flex; align-items: center; gap: 0.5rem;">
              <i data-lucide="activity" style="color: var(--brand-primary);"></i> Registro Reciente de Actividades y Accesos a Mina
            </div>
            <button class="btn btn-secondary btn-sm" onclick="window.appController.navigate('audit')">Ver Bitácora Completa</button>
          </div>
          <div class="table-container">
            <table class="enterprise-table">
              <thead>
                <tr>
                  <th>Fecha / Hora</th>
                  <th>Usuario / Rol</th>
                  <th>Módulo</th>
                  <th>Acción Realizada</th>
                  <th>Detalles Operativos</th>
                </tr>
              </thead>
              <tbody>
                ${data.auditLogs.slice(0, 5).map(log => `
                  <tr>
                    <td><span style="font-family: monospace; font-size: 0.75rem;">${log.timestamp}</span></td>
                    <td><strong>${log.user}</strong> <span style="font-size: 0.75rem; color: var(--brand-gold);">(${log.role})</span></td>
                    <td><span class="badge badge-info">${log.module}</span></td>
                    <td><span class="badge ${log.action.includes('DENEGADO') || log.action.includes('BLOQUEADO') ? 'badge-danger' : 'badge-success'}">${log.action}</span></td>
                    <td>${log.details}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;
  }

  initCharts() {
    if (typeof Chart === 'undefined') return;

    // Chart 1: Categories Doughnut
    const ctxCat = document.getElementById('chartCategoryCanvas');
    if (ctxCat) {
      new Chart(ctxCat, {
        type: 'doughnut',
        data: {
          labels: ['Operación Minera', 'Mantenimiento', 'Logística', 'Seguridad/Medio Amb.', 'Servicios Gral.'],
          datasets: [{
            data: [2, 1, 1, 1, 1],
            backgroundColor: ['#3b82f6', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', font: { size: 10 } } } }
        }
      });
    }

    // Chart 2: Contracts Bar Chart
    const ctxCnt = document.getElementById('chartContractsCanvas');
    if (ctxCnt) {
      new Chart(ctxCnt, {
        type: 'bar',
        data: {
          labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul'],
          datasets: [{
            label: 'Monto Contratos ($M USD)',
            data: [1.45, 0.89, 0.45, 2.1, 0.65, 1.2, 0.32],
            backgroundColor: '#3b82f6',
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: { ticks: { color: '#94a3b8' }, grid: { display: false } },
            y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } }
          },
          plugins: { legend: { display: false } }
        }
      });
    }

    // Chart 3: Docs Horizontal Bar
    const ctxDocs = document.getElementById('chartDocsCanvas');
    if (ctxDocs) {
      new Chart(ctxDocs, {
        type: 'bar',
        data: {
          labels: ['Vigentes', 'Por Vencer', 'Vencidos'],
          datasets: [{
            data: [12, 4, 2],
            backgroundColor: ['#10b981', '#f59e0b', '#ef4444']
          }]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { x: { ticks: { color: '#94a3b8' } }, y: { ticks: { color: '#94a3b8' } } }
        }
      });
    }

    // Chart 4: Insurance Pie Chart
    const ctxIns = document.getElementById('chartInsuranceCanvas');
    if (ctxIns) {
      new Chart(ctxIns, {
        type: 'pie',
        data: {
          labels: ['Vigentes', 'Por Vencer', 'Vencidos'],
          datasets: [{
            data: [3, 1, 1],
            backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', font: { size: 10 } } } }
        }
      });
    }
  }
}

window.dashboardComponent = new DashboardComponent();
