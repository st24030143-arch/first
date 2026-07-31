/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Client-Side PDF & Excel Export Utility Engine
   ========================================================================== */

class ExportEngine {
  exportToCSV(filename, headers, rows) {
    let csvContent = "\uFEFF"; // UTF-8 BOM for Excel compatibility
    csvContent += headers.join(",") + "\n";
    
    rows.forEach(row => {
      const formattedRow = row.map(field => {
        if (field === null || field === undefined) return '""';
        const str = String(field).replace(/"/g, '""');
        return `"${str}"`;
      });
      csvContent += formattedRow.join(",") + "\n";
    });

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${filename}_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  exportCompanies() {
    const companies = window.store.data.companies;
    const headers = ["ID", "Nombre Empresa", "RFC", "Representante Legal", "Correo", "Teléfono", "Categoría", "Especialidad", "Estatus", "Fecha Alta"];
    const rows = companies.map(c => [
      c.id, c.name, c.rfc, c.representative, c.email, c.phone, c.category, c.subcategory, c.status, c.createdAt
    ]);
    this.exportToCSV("FirstMajestic_Empresas_Contratistas", headers, rows);
  }

  exportContracts() {
    const contracts = window.store.data.contracts;
    const headers = ["Número Contrato", "Empresa", "Fecha Inicio", "Fecha Fin", "Días Restantes", "Monto", "Moneda", "Responsable", "Estatus"];
    const rows = contracts.map(c => {
      const comp = window.store.data.companies.find(x => x.id === c.companyId);
      const days = window.store.calculateDaysRemaining(c.endDate);
      return [
        c.number, comp ? comp.name : 'N/A', c.startDate, c.endDate, days, c.amount, c.currency, c.responsible, c.status
      ];
    });
    this.exportToCSV("FirstMajestic_Contratos", headers, rows);
  }

  exportInsurances() {
    const insurances = window.store.data.insurances;
    const headers = ["Póliza", "Aseguradora", "Empresa Contratista", "Tipo Cobertura", "Monto Cobertura", "Moneda", "Fecha Inicio", "Fecha Fin", "Estatus"];
    const rows = insurances.map(i => {
      const comp = window.store.data.companies.find(x => x.id === i.companyId);
      return [
        i.policyNumber, i.insurer, comp ? comp.name : 'N/A', i.type, i.coverageAmount, i.currency, i.startDate, i.endDate, i.status
      ];
    });
    this.exportToCSV("FirstMajestic_Seguros_Polizas", headers, rows);
  }

  exportPersonnel() {
    const workers = window.store.data.workers;
    const headers = ["ID", "Nombre Trabajador", "CURP", "Puesto", "Empresa", "Estatus Acceso"];
    const rows = workers.map(w => {
      const comp = window.store.data.companies.find(x => x.id === w.companyId);
      return [
        w.id, w.name, w.curp, w.position, comp ? comp.name : 'N/A', w.status
      ];
    });
    this.exportToCSV("FirstMajestic_Personal_Contratista", headers, rows);
  }

  exportAuditLogs() {
    const logs = window.store.data.auditLogs;
    const headers = ["ID", "Fecha Hora", "Usuario", "Rol", "Acción", "Módulo", "IP", "Detalles"];
    const rows = logs.map(l => [
      l.id, l.timestamp, l.user, l.role, l.action, l.module, l.ip, l.details
    ]);
    this.exportToCSV("FirstMajestic_Bitacora_Auditoria", headers, rows);
  }

  printPDFReport(title, contentHtml) {
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>${title} - First Majestic Silver Corp</title>
        <style>
          body { font-family: sans-serif; padding: 2rem; color: #1e293b; }
          .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0f172a; padding-bottom: 1rem; margin-bottom: 1.5rem; }
          .logo-title { font-size: 1.5rem; font-weight: bold; color: #0f172a; }
          .subtitle { font-size: 0.875rem; color: #64748b; }
          table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
          th, td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; font-size: 12px; }
          th { background-color: #f1f5f9; font-weight: bold; }
          .badge { padding: 3px 6px; border-radius: 4px; font-weight: bold; font-size: 10px; text-transform: uppercase; }
          .footer { margin-top: 2rem; font-size: 10px; color: #94a3b8; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 1rem; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="logo-title">FIRST MAJESTIC SILVER CORP</div>
            <div class="subtitle">Contractor Management System | Enterprise Audit Report</div>
          </div>
          <div style="text-align: right; font-size: 11px;">
            <div><strong>Fecha:</strong> ${new Date().toLocaleDateString('es-MX')}</div>
            <div><strong>Generado por:</strong> ${window.authManager ? window.authManager.currentUser.name : 'Sistema'}</div>
          </div>
        </div>
        <h2>${title}</h2>
        ${contentHtml}
        <div class="footer">
          Documento confidencial para uso interno exclusivo de First Majestic Silver Corp y filiales mineras.
        </div>
      </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 500);
  }
}

window.exportEngine = new ExportEngine();
