/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Google Gemini AI Assistant Integration Engine
   ========================================================================== */

class GeminiAssistantEngine {
  constructor() {
    this.apiKey = localStorage.getItem("GEMINI_API_KEY") || "";
  }

  setApiKey(key) {
    this.apiKey = key;
    localStorage.setItem("GEMINI_API_KEY", key);
  }

  // Generate real-time data context string from store
  getDatabaseContext() {
    const data = window.store.data;
    const metrics = window.store.getDashboardMetrics();

    return `
Estás asistiendo al sistema "Contractor Management System - First Majestic Silver Corp".
Información de la base de datos en tiempo real (Fecha de corte del sistema: 31 de Julio de 2026):

MÉTRICAS EJECUTIVAS:
- Total Empresas: ${metrics.totalCompanies}
- Empresas Bloqueadas: ${metrics.blockedCompanies}
- Contratos Activos: ${activeContractsCount(data)}
- Contratos Por Vencer (<30 días): ${expiringContractsCount(data)}
- Contratos Vencidos: ${expiredContractsCount(data)}
- Seguros Vencidos: ${metrics.expiredInsurances}
- Capacitaciones DC-3 Pendientes/Vencidas: ${metrics.pendingTrainings}
- Accesos Denegados Recientes: ${metrics.blockedAccesses}

LISTA DE EMPRESAS CONTRATISTAS:
${data.companies.map(c => `- ${c.name} (RFC: ${c.rfc}, Cat: ${c.category}, Estado: ${c.status}, Rep: ${c.representative})`).join("\n")}

LISTA DE CONTRATOS:
${data.contracts.map(c => {
  const comp = data.companies.find(x => x.id === c.companyId);
  const days = window.store.calculateDaysRemaining(c.endDate);
  return `- Contrato ${c.number} | Empresa: ${comp ? comp.name : 'N/A'} | Monto: $${c.amount} ${c.currency} | Fin: ${c.endDate} (${days} días restantes) | Estatus: ${c.status}`;
}).join("\n")}

LISTA DE SEGUROS Y PÓLIZAS:
${data.insurances.map(i => {
  const comp = data.companies.find(x => x.id === i.companyId);
  return `- Póliza ${i.policyNumber} (${i.insurer}) | Empresa: ${comp ? comp.name : 'N/A'} | Tipo: ${i.type} | Fin: ${i.endDate} | Estatus: ${i.status}`;
}).join("\n")}

LISTA DE CAPACITACIONES DC-3 / PERSONAL DENEGADO:
${data.workers.map(w => {
  const comp = data.companies.find(x => x.id === w.companyId);
  const tr = data.trainings.filter(t => t.workerId === w.id);
  return `- Trabajador: ${w.name} (${w.position}, ${comp ? comp.name : 'N/A'}) | Acceso: ${w.status} | Cursos DC-3: ${tr.map(t => t.courseName + ' [' + t.status + ']').join('; ')}`;
}).join("\n")}

HISTORIAL DE ACCESOS DENEGADOS:
${data.accessLogs.filter(a => !a.allowed).map(a => `- ${a.timestamp} | Mina/Planta: ${a.site} | Motivo: ${a.reason}`).join("\n")}
`;
  }

  async askQuestion(userQuery) {
    const context = this.getDatabaseContext();
    const systemPrompt = `Eres el Asistente Ejecutivo con Inteligencia Artificial de First Majestic Silver Corp, especializado en auditoría minera y control de contratistas.
Responde a las preguntas del usuario utilizando ÚNICAMENTE la información de la base de datos provista a continuación.
Mantén un tono profesional, preciso, estructurado y enfocado en la prevención de riesgos operativos e industriales en mina. Formatea la respuesta con markdown.

BASE DE DATOS:
${context}`;

    if (this.apiKey) {
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${this.apiKey}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{
              parts: [{ text: `${systemPrompt}\n\nPregunta del Usuario: ${userQuery}` }]
            }]
          })
        });
        const result = await response.json();
        if (result.candidates && result.candidates[0].content.parts[0].text) {
          return result.candidates[0].content.parts[0].text;
        }
      } catch (e) {
        console.warn("Gemini API call failed or network issue, using smart context fallback parser:", e);
      }
    }

    // Smart Fallback Processing Engine using internal DB state
    return this.generateSmartFallbackResponse(userQuery);
  }

  generateSmartFallbackResponse(query) {
    const q = query.toLowerCase();
    const data = window.store.data;

    if (q.includes("vencen este mes") || q.includes("contratos por vencer")) {
      const expiring = data.contracts.filter(c => {
        const d = window.store.calculateDaysRemaining(c.endDate);
        return d >= 0 && d <= 30;
      });
      if (expiring.length === 0) return "Actualmente no hay contratos que vencen este mes.";
      let res = "### ⚠️ Contratos Por Vencer Este Mes:\n\n";
      expiring.forEach(c => {
        const comp = data.companies.find(x => x.id === c.companyId);
        const days = window.store.calculateDaysRemaining(c.endDate);
        res += `- **${c.number}** - *${comp ? comp.name : 'N/A'}*\n  - **Monto:** $${c.amount.toLocaleString()} ${c.currency}\n  - **Vencimiento:** ${c.endDate} (**${days} días restantes**)\n  - **Responsable FM:** ${c.responsible}\n\n`;
      });
      res += "> **Recomendación:** Iniciar proceso de licitación o adconvenio de prórroga con 15 días de anticipación.";
      return res;
    }

    if (q.includes("documentos pendientes") || q.includes("documento")) {
      const pending = data.documents.filter(d => d.status === "Por Vencer" || d.status === "Vencido");
      let res = "### 📄 Estado de Documentos Pendientes y Vencidos:\n\n";
      pending.forEach(d => {
        const comp = data.companies.find(x => x.id === d.companyId);
        res += `- **${d.type}** (${d.number})\n  - **Empresa:** ${comp ? comp.name : 'N/A'}\n  - **Estatus:** \`${d.status}\` | Vence: ${d.expiryDate}\n\n`;
      });
      return res;
    }

    if (q.includes("seguros vencidos") || q.includes("pólizas")) {
      const expiredIns = data.insurances.filter(i => i.status === "Vencido" || window.store.calculateDaysRemaining(i.endDate) < 0);
      let res = "### 🛡️ Pólizas de Seguro Vencidas (Riesgo Crítico):\n\n";
      if (expiredIns.length === 0) return "No se registraron pólizas vencidas en este momento.";
      expiredIns.forEach(i => {
        const comp = data.companies.find(x => x.id === i.companyId);
        res += `- **${i.insurer} - Póliza ${i.policyNumber}**\n  - **Empresa:** ${comp ? comp.name : 'N/A'}\n  - **Tipo:** ${i.type}\n  - **Cobertura:** $${i.coverageAmount.toLocaleString()} ${i.currency}\n  - **Acción:** Acceso a mina suspendido automáticamente.\n\n`;
      });
      return res;
    }

    if (q.includes("mantenimiento")) {
      const mantComp = data.companies.filter(c => c.category.includes("Mantenimiento"));
      let res = "### 🛠️ Contratistas de Mantenimiento Mecánico y Eléctrico:\n\n";
      mantComp.forEach(c => {
        res += `- **${c.name}** (${c.subcategory})\n  - **RFC:** ${c.rfc}\n  - **Representante:** ${c.representative}\n  - **Estado:** \`${c.status}\`\n\n`;
      });
      return res;
    }

    if (q.includes("reporte ejecutivo") || q.includes("resumen")) {
      const metrics = window.store.getDashboardMetrics();
      return `### 📊 Reporte Ejecutivo de Control de Contratistas
**First Majestic Silver Corp - San Dimas / Santa Elena / La Encantada**

- **Total de Contratistas Registrados:** ${metrics.totalCompanies}
- **Empresas Operativas Activas:** ${metrics.totalCompanies - metrics.blockedCompanies}
- **Empresas Bloqueadas por Incumplimiento:** ${metrics.blockedCompanies} (VIGIL)
- **Salud de Contratos:**
  - Activos: ${metrics.activeContracts}
  - Por vencer (<30d): ${metrics.expiringContracts}
  - Vencidos: ${metrics.expiredContracts}

**Nivel de Riesgo Operativo:** 🟡 **MODERADO** (Se requiere atención inmediata en renovación de contrato de acarreo y fletes LOG-2024-005 y pólizas de RC).`;
    }

    if (q.includes("capacitaciones") || q.includes("trabajadores") || q.includes("dc-3")) {
      const pendingTr = data.trainings.filter(t => t.status === "Vencido" || window.store.calculateDaysRemaining(t.expiryDate) < 0);
      let res = "### 👷 Trabajadores con Cursos DC-3 / Capacitación Vencida:\n\n";
      pendingTr.forEach(t => {
        const wrk = data.workers.find(w => w.id === t.workerId);
        const comp = wrk ? data.companies.find(c => c.id === wrk.companyId) : null;
        res += `- **${wrk ? wrk.name : 'Desconocido'}** (${wrk ? wrk.position : 'N/A'})\n  - **Empresa:** ${comp ? comp.name : 'N/A'}\n  - **Curso Afectado:** ${t.courseName}\n  - **Vencimiento:** ${t.expiryDate}\n\n`;
      });
      return res;
    }

    if (q.includes("no pueden ingresar") || q.includes("acceso denegado")) {
      const blockedAcc = data.accessLogs.filter(a => !a.allowed);
      let res = "### 🛑 Registros Recientes de Intento de Acceso Denegado:\n\n";
      blockedAcc.forEach(a => {
        res += `- **Fecha/Hora:** ${a.timestamp}\n  - **Ubicación:** ${a.site}\n  - **Motivo de Bloqueo:** ${a.reason}\n\n`;
      });
      return res;
    }

    // Default synthesis
    return `### 💡 Respuesta Asistente IA (Base de Datos en Tiempo Real)

He analizado tu consulta: *"${query}"*.

**Resultados clave:**
- Actualmente supervisando **${data.companies.length} empresas contratistas** y **${data.contracts.length} contratos vigentes/en revisión**.
- Hay **${data.contracts.filter(c => c.status === 'Por Vencer').length} contratos por vencer** que requieren atención de la Superintendencia.
- Se registran **${data.accessLogs.filter(a => !a.allowed).length} eventos de acceso bloqueado** por falta de normatividad NOM-023-STPS o seguros.

Puedes preguntarme por reportes ejecutivos, detalle de contratos o estado de capacitaciones DC-3 de cualquier empresa.`;
  }
}

function activeContractsCount(data) {
  return data.contracts.filter(c => window.store.getContractStatus(c.endDate) === "Activo").length;
}
function expiringContractsCount(data) {
  return data.contracts.filter(c => window.store.getContractStatus(c.endDate) === "Por Vencer").length;
}
function expiredContractsCount(data) {
  return data.contracts.filter(c => window.store.getContractStatus(c.endDate) === "Vencido").length;
}

window.geminiEngine = new GeminiAssistantEngine();
