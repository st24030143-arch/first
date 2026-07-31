/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Excel/CSV Drag-and-Drop Bulk Data Import Tool
   ========================================================================== */

class BulkUploadComponent {
  constructor() {
    this.parsedRows = [];
  }

  render() {
    return `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <h1 style="font-size: 1.5rem; font-weight: 800; color: var(--text-main);">Carga Masiva de Datos desde Excel / CSV</h1>
            <p style="color: var(--text-muted); font-size: 0.875rem;">Importación masiva de empresas contratistas, contratos y personal desde plantillas estandarizadas.</p>
          </div>
          <button class="btn btn-secondary" onclick="window.bulkUploadComponent.downloadTemplate()">
            <i data-lucide="file-spreadsheet"></i> Descargar Plantilla Excel/CSV
          </button>
        </div>

        <!-- Drag and Drop Dropzone -->
        <div 
          class="glass-panel" 
          style="padding: 2.5rem; border: 2px dashed var(--brand-gold); text-align: center; cursor: pointer; transition: all 0.3s ease;"
          ondragover="event.preventDefault(); this.style.borderColor='var(--brand-primary)';"
          ondragleave="this.style.borderColor='var(--brand-gold)';"
          ondrop="window.bulkUploadComponent.handleDropFile(event)"
        >
          <div style="width: 4rem; height: 4rem; background: rgba(245, 158, 11, 0.15); border-radius: 9999px; display: inline-flex; align-items: center; justify-content: justify-content; align-items: center; justify-content: center; color: var(--brand-gold); margin-bottom: 1rem;">
            <i data-lucide="upload" style="width: 2.25rem; height: 2.25rem;"></i>
          </div>
          <div style="font-weight: 800; font-size: 1.125rem; color: var(--text-main);">Arrastra y suelta tu archivo .CSV o .XLSX aquí</div>
          <div style="font-size: 0.8125rem; color: var(--text-muted); margin-top: 0.375rem;">O selecciona un archivo local preparado con la estructura oficial de First Majestic.</div>
          
          <input type="file" id="bulkFileInput" accept=".csv, .xlsx, .xls" style="display: none;" onchange="window.bulkUploadComponent.handleFileInput(event)" />
          <button class="btn btn-gold" style="margin-top: 1.25rem;" onclick="document.getElementById('bulkFileInput').click()">
            Examinar Archivos Locales
          </button>
        </div>

        <!-- Parsed Preview Grid -->
        <div id="bulkPreviewContainer" style="display: none;"></div>

      </div>
    `;
  }

  downloadTemplate() {
    const headers = ["NombreEmpresa", "RFC", "RepresentanteLegal", "Correo", "Telefono", "Categoria", "Subcategoria", "Estatus"];
    const sampleRows = [
      ["Exploraciones y Minas del Pacífico S.A.", "EMP190412KH9", "Ing. Roberto Garza", "rgarza@minaspacifico.mx", "+52 618 123 4567", "Operación Minera y Exploración", "Perforación a diamante", "Activo"],
      ["Mantenimiento Pesado de Mina S.C.", "MPM200115TL4", "Lic. María Torres", "mtorres@mantpesado.com", "+52 674 862 0110", "Mantenimiento Mecánico y Eléctrico", "Equipo pesado", "Activo"]
    ];
    window.exportEngine.exportToCSV("Plantilla_Importacion_Contratistas_FirstMajestic", headers, sampleRows);
  }

  handleDropFile(e) {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) this.processFile(files[0]);
  }

  handleFileInput(e) {
    const files = e.target.files;
    if (files.length > 0) this.processFile(files[0]);
  }

  processFile(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const lines = text.split("\n").filter(l => l.trim());
      if (lines.length <= 1) {
        alert("El archivo está vacío o no contiene filas de datos.");
        return;
      }

      const rows = lines.slice(1).map(line => {
        const parts = line.split(",").map(p => p.replace(/"/g, '').trim());
        return {
          name: parts[0] || 'Empresa Importada',
          rfc: parts[1] || 'XAXX010101000',
          representative: parts[2] || 'Representante',
          email: parts[3] || 'contacto@empresa.com',
          phone: parts[4] || '+52 618 000 0000',
          category: parts[5] || 'Operación Minera y Exploración',
          subcategory: parts[6] || 'General',
          status: parts[7] || 'Activo'
        };
      });

      this.parsedRows = rows;
      this.renderPreview(rows);
    };
    reader.readAsText(file);
  }

  renderPreview(rows) {
    const container = document.getElementById("bulkPreviewContainer");
    container.style.display = "block";
    container.innerHTML = `
      <div class="glass-panel" style="padding: 1.25rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
          <div style="font-weight: 800; font-size: 1rem; color: var(--text-main);">
            Vista Previa de Registros a Importar (${rows.length} empresas detectadas)
          </div>
          <button class="btn btn-primary" onclick="window.bulkUploadComponent.commitImport()">
            <i data-lucide="check-circle"></i> Confirmar e Importar a Base de Datos
          </button>
        </div>

        <div class="table-container">
          <table class="enterprise-table">
            <thead>
              <tr>
                <th>Empresa Contratista</th>
                <th>RFC</th>
                <th>Representante</th>
                <th>Correo</th>
                <th>Categoría</th>
                <th>Estatus</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map(r => `
                <tr>
                  <td><strong>${r.name}</strong></td>
                  <td><span style="font-family:monospace;">${r.rfc}</span></td>
                  <td>${r.representative}</td>
                  <td>${r.email}</td>
                  <td>${r.category}</td>
                  <td><span class="badge badge-success">${r.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
  }

  commitImport() {
    this.parsedRows.forEach(row => {
      window.store.addCompany({
        name: row.name,
        rfc: row.rfc,
        representative: row.representative,
        email: row.email,
        phone: row.phone,
        category: row.category,
        subcategory: row.subcategory,
        status: row.status,
        address: "Importación Masiva Excel",
        notes: "Registrado vía Carga Masiva CSV/Excel."
      }, window.authManager.currentUser.name);
    });

    alert(`¡Éxito! Se han importado ${this.parsedRows.length} empresas a la base de datos de First Majestic.`);
    this.parsedRows = [];
    document.getElementById("bulkPreviewContainer").style.display = "none";
    window.appController.render();
  }
}

window.bulkUploadComponent = new BulkUploadComponent();
