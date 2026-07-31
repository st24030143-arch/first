/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Central Reactive Store & Data Management Engine
   ========================================================================== */

const INITIAL_SEED_DATA = {
  companies: [
    {
      id: "comp-001",
      name: "Perforaciones Diamante del Norte S.A. de C.V.",
      rfc: "PDN080412KH9",
      representative: "Ing. Roberto Garza Sada",
      email: "rgarza@perforacionesnorte.com.mx",
      phone: "+52 618 123 4567",
      address: "Av. Minerales 405, Zona Industrial, Durango, Dgo.",
      category: "Operación Minera y Exploración",
      subcategory: "Perforación a diamante",
      status: "Activo",
      createdAt: "2024-01-15",
      logo: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=120&auto=format&fit=crop&q=60",
      notes: "Contratista principal para exploración profunda en Mina San Dimas."
    },
    {
      id: "comp-002",
      name: "Desarrollos y Soporte Minero Durango S.C.",
      rfc: "DSM1209018A2",
      representative: "Lic. María Elena Torres",
      email: "contacto@desarrollosmineros.mx",
      phone: "+52 618 811 9020",
      address: "Carr. Parral Km 12.5, Victoria de Durango",
      category: "Operación Minera y Exploración",
      subcategory: "Fortificación y soporte",
      status: "Activo",
      createdAt: "2024-02-01",
      logo: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?w=120&auto=format&fit=crop&q=60",
      notes: "Especialistas en colocación de malla y ademe con concreto lanzado (Shotcrete)."
    },
    {
      id: "comp-003",
      name: "Electromecánica Minera de la Sierra S.A.",
      rfc: "EMS990315TL4",
      representative: "Ing. Carlos Mendoza Ruiz",
      email: "cmendoza@ems-sierra.com",
      phone: "+52 674 862 0110",
      address: "Calle Mina La Encantada #88, Ocampo, Coahuila",
      category: "Mantenimiento Mecánico y Eléctrico",
      subcategory: "Electricidad de alta tensión",
      status: "Activo",
      createdAt: "2023-11-10",
      logo: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=120&auto=format&fit=crop&q=60",
      notes: "Encargados del subestación eléctrica en Santa Elena."
    },
    {
      id: "comp-004",
      name: "Transportes de Mineral y Concentrados de Sonora",
      rfc: "TMC1507204M1",
      representative: "Don Fernando Beltrán",
      email: "fbeltran@transmineral.com.mx",
      phone: "+52 662 250 4030",
      address: "Blvd. Solidaridad 1100, Hermosillo, Sonora",
      category: "Logística",
      subcategory: "Transporte de concentrado",
      status: "Activo",
      createdAt: "2023-08-05",
      logo: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=120&auto=format&fit=crop&q=60",
      notes: "Flota de góndolas para acarreo hacia fundición."
    },
    {
      id: "comp-005",
      name: "Seguridad Privada y Blindaje Industrial VIGIL",
      rfc: "SPB0411309K2",
      representative: "Capitán Jorge Valenzuela",
      email: "jvalenzuela@vigilseguridad.com",
      phone: "+52 618 813 4455",
      address: "Calle Hidalgo 214, Centro, Durango",
      category: "Seguridad y Medio Ambiente",
      subcategory: "Seguridad privada",
      status: "Bloqueado",
      createdAt: "2023-05-12",
      logo: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=120&auto=format&fit=crop&q=60",
      notes: "BLOQUEADO TEMPORALMENTE: Póliza de responsabilidad civil vencida y falta de certificación SEDENA."
    },
    {
      id: "comp-006",
      name: "Servicios de Comedor e Higiene Minera Gourmet",
      rfc: "SHM170208PP3",
      representative: "Chef Laura Prieto",
      email: "lprieto@higienemineragourmet.com",
      phone: "+52 674 862 0900",
      address: "Campamento Mina San Dimas, Tayoltita",
      category: "Servicios Generales",
      subcategory: "Comedores industriales",
      status: "Activo",
      createdAt: "2024-03-20",
      logo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=120&auto=format&fit=crop&q=60",
      notes: "Alimentación de 850 colaboradores diarios en Tayoltita."
    }
  ],

  contracts: [
    {
      id: "cnt-101",
      companyId: "comp-001",
      number: "FM-SD-2024-089",
      startDate: "2024-01-01",
      endDate: "2026-08-25", // Expiring in ~25 days
      amount: 1450000.00,
      currency: "USD",
      responsible: "Ing. Alejandro Morales (Superintendente Mina)",
      pdfUrl: "CONTRATO_FM_SD_2024_089.pdf",
      status: "Por Vencer",
      notes: "Contrato de perforación barrenación profunda 5,000m."
    },
    {
      id: "cnt-102",
      companyId: "comp-002",
      number: "FM-SE-2024-012",
      startDate: "2024-02-15",
      endDate: "2026-12-31",
      amount: 890000.00,
      currency: "USD",
      responsible: "Ing. Fernando Castro (Jefe Fortificación)",
      pdfUrl: "CONTRATO_FM_SE_2024_012.pdf",
      status: "Activo",
      notes: "Suministro e instalación de anclas split set y varilla corrugada."
    },
    {
      id: "cnt-103",
      companyId: "comp-003",
      number: "FM-LE-2023-104",
      startDate: "2023-11-01",
      endDate: "2026-07-15", // Expired
      amount: 320000.00,
      currency: "USD",
      responsible: "Ing. Mario Zavala (Gerente Mantenimiento)",
      pdfUrl: "CONTRATO_FM_LE_2023_104.pdf",
      status: "Vencido",
      notes: "Mantenimiento preventivo subestación de 115kV."
    },
    {
      id: "cnt-104",
      companyId: "comp-004",
      number: "FM-LOG-2024-005",
      startDate: "2024-01-10",
      endDate: "2026-08-10", // Expiring in ~10 days (Critical)
      amount: 2100000.00,
      currency: "USD",
      responsible: "Lic. Sophia Villarreal (Superintendente Logística)",
      pdfUrl: "CONTRATO_FM_LOG_2024_005.pdf",
      status: "Por Vencer",
      notes: "Flete terrestre mineral concentrado San Dimas - Manzanillo."
    },
    {
      id: "cnt-105",
      companyId: "comp-005",
      number: "FM-SEG-2023-088",
      startDate: "2023-06-01",
      endDate: "2026-06-01", // Expired
      amount: 450000.00,
      currency: "USD",
      responsible: "Lic. Gabriel Domínguez (Jefe Seguridad Corp)",
      pdfUrl: "CONTRATO_FM_SEG_2023_088.pdf",
      status: "Vencido",
      notes: "Patrullaje de accesos a mina y escolta de valores."
    }
  ],

  documents: [
    {
      id: "doc-501",
      companyId: "comp-001",
      type: "Acta Constitutiva",
      number: "Escritura 45,901 Notaría 8",
      issueDate: "2008-04-12",
      expiryDate: "2099-12-31",
      status: "Vigente",
      pdfUrl: "ACTA_CONSTITUTIVA_PDN.pdf",
      notes: "Inscrita en el Registro Público de la Propiedad."
    },
    {
      id: "doc-502",
      companyId: "comp-001",
      type: "Opinión de Cumplimiento SAT (32-D)",
      number: "SAT-2026-07-889",
      issueDate: "2026-07-01",
      expiryDate: "2026-08-01", // Expiration near
      status: "Por Vencer",
      pdfUrl: "SAT_32D_PDN_JULIO.pdf",
      notes: "Opinión positiva emitida por SAT."
    },
    {
      id: "doc-503",
      companyId: "comp-003",
      type: "Licencia de Trabajos en Alta Tensión",
      number: "LIC-AT-9082",
      issueDate: "2025-01-10",
      expiryDate: "2026-07-10", // Expired
      status: "Vencido",
      pdfUrl: "LICENCIA_ALTA_TENSION.pdf",
      notes: "Pendiente renovación por la CRE."
    },
    {
      id: "doc-504",
      companyId: "comp-005",
      type: "Permiso SEDENA Portación de Armas",
      number: "SEDENA-DGFA-4401",
      issueDate: "2023-01-01",
      expiryDate: "2026-05-30", // Expired
      status: "Vencido",
      pdfUrl: "PERMISO_SEDENA_VIGIL.pdf",
      notes: "Causa principal del bloqueo de la empresa."
    }
  ],

  insurances: [
    {
      id: "ins-801",
      companyId: "comp-001",
      type: "Responsabilidad Civil Minera y Subterránea",
      insurer: "AXA Seguros México S.A.",
      policyNumber: "POL-AXA-990812-M",
      startDate: "2025-08-15",
      endDate: "2026-08-15", // Expiring in 15 days
      coverageAmount: 5000000.00,
      currency: "USD",
      pdfUrl: "POLIZA_AXA_PERFORACIONES.pdf",
      status: "Por Vencer"
    },
    {
      id: "ins-802",
      companyId: "comp-002",
      type: "Seguro de Accidentes de Trabajo Minero",
      insurer: "GNP Seguros",
      policyNumber: "GNP-MIN-441029",
      startDate: "2025-10-01",
      endDate: "2026-10-01",
      coverageAmount: 2500000.00,
      currency: "USD",
      pdfUrl: "POLIZA_GNP_DESARROLLOS.pdf",
      status: "Vigente"
    },
    {
      id: "ins-803",
      companyId: "comp-005",
      type: "Responsabilidad Civil General",
      insurer: "Seguros Banorte",
      policyNumber: "BAN-RC-887102",
      startDate: "2024-06-01",
      endDate: "2026-06-01", // Expired
      coverageAmount: 1000000.00,
      currency: "USD",
      pdfUrl: "POLIZA_BANORTE_VIGIL.pdf",
      status: "Vencido"
    }
  ],

  workers: [
    {
      id: "wrk-301",
      companyId: "comp-001",
      name: "Juan Pedro Morales Luna",
      curp: "MOLJ880412HDFR09",
      position: "Perforista Señor Subterráneo",
      phone: "+52 618 901 1122",
      status: "Permitido",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&auto=format&fit=crop&q=60"
    },
    {
      id: "wrk-302",
      companyId: "comp-001",
      name: "Arturo Hernández Zúñiga",
      curp: "HEZA921105HDRN04",
      position: "Ayudante de Perforación",
      phone: "+52 618 443 2211",
      status: "Permitido",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60"
    },
    {
      id: "wrk-303",
      companyId: "comp-003",
      name: "Héctor Manuel Solares",
      curp: "SOHM850319HSLN08",
      position: "Ingeniero Liniero de Alta Tensión",
      phone: "+52 674 102 9944",
      status: "Denegado",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60"
    },
    {
      id: "wrk-304",
      companyId: "comp-005",
      name: "Gonzalo Fierro Ramos",
      curp: "FIGR900714HDGG01",
      position: "Guardia de Custodia",
      phone: "+52 618 332 9900",
      status: "Denegado",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60"
    }
  ],

  trainings: [
    {
      id: "trn-901",
      workerId: "wrk-301",
      courseName: "DC-3 Inducción de Seguridad Minera e Identificación de Peligros (NOM-023-STPS)",
      instructor: "Capacitaciones Mineras de México S.C.",
      issueDate: "2025-08-10",
      expiryDate: "2026-08-10", // 10 days left
      certificatePdf: "DC3_NOM023_JUAN_MORALES.pdf",
      status: "Por Vencer"
    },
    {
      id: "trn-902",
      workerId: "wrk-301",
      courseName: "DC-3 Operación Segura de Maquinaria de Perforación Diamante",
      instructor: "Safety Mining Institute",
      issueDate: "2025-11-20",
      expiryDate: "2027-11-20",
      certificatePdf: "DC3_MAQUINARIA_JUAN_MORALES.pdf",
      status: "Vigente"
    },
    {
      id: "trn-903",
      workerId: "wrk-303",
      courseName: "DC-3 Trabajos en Alturas y Subestaciones Eléctricas",
      instructor: "Instituto de Seguridad Eléctrica",
      issueDate: "2024-06-01",
      expiryDate: "2026-06-01", // Expired
      certificatePdf: "DC3_ALTURAS_HECTOR_SOLARES.pdf",
      status: "Vencido"
    }
  ],

  accessLogs: [
    {
      id: "acc-001",
      workerId: "wrk-301",
      companyId: "comp-001",
      site: "Mina San Dimas (Bocamina Nivel 12)",
      timestamp: "2026-07-31 07:15:22",
      allowed: true,
      reason: "Acceso autorizado. Documentación y DC-3 vigentes."
    },
    {
      id: "acc-002",
      workerId: "wrk-303",
      companyId: "comp-003",
      site: "Planta Santa Elena (Subestación Principal)",
      timestamp: "2026-07-31 08:02:11",
      allowed: false,
      reason: "ACCESO DENEGADO: DC-3 Trabajos en Alturas vencido desde 2026-06-01."
    },
    {
      id: "acc-003",
      workerId: "wrk-304",
      companyId: "comp-005",
      site: "Garita Acceso Principal San Dimas",
      timestamp: "2026-07-31 08:30:45",
      allowed: false,
      reason: "ACCESO DENEGADO: Empresa contratista VIGIL con estatus BLOQUEADO."
    }
  ],

  auditLogs: [
    {
      id: "aud-001",
      timestamp: "2026-07-31 08:30:45",
      user: "Guardia Garita Principal",
      role: "Seguridad Industrial",
      action: "ACCESO_DENEGADO",
      module: "Control de Accesos",
      ip: "192.168.1.104",
      details: "Intento de ingreso bloqueado para Gonzalo Fierro (VIGIL)."
    },
    {
      id: "aud-002",
      timestamp: "2026-07-30 16:45:00",
      user: "Admin Sistema",
      role: "Administrador",
      action: "CAMBIO_ESTADO_EMPRESA",
      module: "Empresas",
      ip: "10.0.4.12",
      details: "Empresa VIGIL cambiada a estatus BLOQUEADO por omisión de renovación de seguros."
    }
  ],

  notifications: [
    {
      id: "notif-001",
      title: "Contrato Por Vencer (25 días)",
      message: "El contrato FM-SD-2024-089 de Perforaciones Diamante del Norte vence el 25/08/2026.",
      severity: "warning",
      timestamp: "2026-07-31 06:00:00",
      read: false
    },
    {
      id: "notif-002",
      title: "CRÍTICO: Contrato Vencido",
      message: "El contrato FM-LE-2023-104 de Electromecánica Minera de la Sierra ha vencido.",
      severity: "danger",
      timestamp: "2026-07-16 00:00:00",
      read: false
    },
    {
      id: "notif-003",
      title: "Póliza de Seguro Por Vencer",
      message: "La póliza AXA de Perforaciones Diamante vence en 15 días.",
      severity: "warning",
      timestamp: "2026-07-31 07:00:00",
      read: true
    }
  ]
};

class EnterpriseStore {
  constructor() {
    this.data = this.loadData();
    this.listeners = [];
  }

  loadData() {
    const saved = localStorage.getItem("FM_CONTRACTOR_SYSTEM_DB");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error loading stored data, re-initializing seed:", e);
      }
    }
    this.saveData(INITIAL_SEED_DATA);
    return INITIAL_SEED_DATA;
  }

  saveData(data) {
    this.data = data || this.data;
    localStorage.setItem("FM_CONTRACTOR_SYSTEM_DB", JSON.stringify(this.data));
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(fn => fn(this.data));
  }

  // --- Calculations ---
  calculateDaysRemaining(dateString) {
    if (!dateString) return 0;
    const target = new Date(dateString);
    const today = new Date("2026-07-31"); // System current simulated reference date
    const diffTime = target - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  getContractStatus(endDate) {
    const days = this.calculateDaysRemaining(endDate);
    if (days < 0) return "Vencido";
    if (days <= 30) return "Por Vencer";
    return "Activo";
  }

  // --- Summary Metrics for Dashboard ---
  getDashboardMetrics() {
    const companies = this.data.companies;
    const contracts = this.data.contracts;
    const documents = this.data.documents;
    const insurances = this.data.insurances;
    const trainings = this.data.trainings;
    const accessLogs = this.data.accessLogs;

    const totalCompanies = companies.length;
    const blockedCompanies = companies.filter(c => c.status === "Bloqueado").length;
    
    const activeContracts = contracts.filter(c => this.getContractStatus(c.endDate) === "Activo").length;
    const expiringContracts = contracts.filter(c => this.getContractStatus(c.endDate) === "Por Vencer").length;
    const expiredContracts = contracts.filter(c => this.getContractStatus(c.endDate) === "Vencido").length;

    const pendingDocs = documents.filter(d => d.status === "Por Vencer" || d.status === "Vencido").length;
    const expiredInsurances = insurances.filter(i => i.status === "Vencido" || this.calculateDaysRemaining(i.endDate) < 0).length;
    const pendingTrainings = trainings.filter(t => t.status === "Vencido" || this.calculateDaysRemaining(t.expiryDate) < 0).length;

    const activeAccesses = accessLogs.filter(a => a.allowed).length;
    const blockedAccesses = accessLogs.filter(a => !a.allowed).length;

    return {
      totalCompanies,
      blockedCompanies,
      activeContracts,
      expiringContracts,
      expiredContracts,
      pendingDocs,
      expiredInsurances,
      pendingTrainings,
      activeAccesses,
      blockedAccesses
    };
  }

  // --- CRUD Operations with Audit Logging ---
  addCompany(company, user = "Sistema Admin") {
    company.id = "comp-" + Date.now().toString(36);
    company.createdAt = new Date().toISOString().split("T")[0];
    this.data.companies.push(company);
    this.logAudit(user, "CREAR_EMPRESA", "Empresas", `Registrada nueva empresa ${company.name} (${company.rfc}).`);
    this.saveData();
    return company;
  }

  updateCompany(id, updatedFields, user = "Sistema Admin") {
    const index = this.data.companies.findIndex(c => c.id === id);
    if (index !== -1) {
      const prev = { ...this.data.companies[index] };
      this.data.companies[index] = { ...this.data.companies[index], ...updatedFields };
      this.logAudit(user, "MODIFICAR_EMPRESA", "Empresas", `Modificada empresa ${prev.name}. Estatus: ${this.data.companies[index].status}`);
      this.saveData();
    }
  }

  addContract(contract, user = "Sistema Admin") {
    contract.id = "cnt-" + Date.now().toString(36);
    contract.status = this.getContractStatus(contract.endDate);
    this.data.contracts.push(contract);
    this.logAudit(user, "CREAR_CONTRATO", "Contratos", `Registrado contrato ${contract.number} por $${contract.amount} ${contract.currency}.`);
    this.saveData();
    return contract;
  }

  updateContractStatus(id, newStatus, user = "Sistema Admin") {
    const contract = this.data.contracts.find(c => c.id === id);
    if (contract) {
      const old = contract.status;
      contract.status = newStatus;
      this.logAudit(user, "CAMBIO_ESTADO_CONTRATO", "Contratos", `Contrato ${contract.number} cambió de ${old} a ${newStatus}.`);
      this.saveData();
    }
  }

  addDocument(doc, user = "Sistema Admin") {
    doc.id = "doc-" + Date.now().toString(36);
    this.data.documents.push(doc);
    this.logAudit(user, "SUBIR_DOCUMENTO", "Documentos", `Subido documento ${doc.type} (${doc.number}).`);
    this.saveData();
  }

  addInsurance(ins, user = "Sistema Admin") {
    ins.id = "ins-" + Date.now().toString(36);
    this.data.insurances.push(ins);
    this.logAudit(user, "REGISTRAR_SEGURO", "Seguros", `Registrada póliza ${ins.policyNumber} de ${ins.insurer}.`);
    this.saveData();
  }

  addWorker(worker, user = "Sistema Admin") {
    worker.id = "wrk-" + Date.now().toString(36);
    this.data.workers.push(worker);
    this.logAudit(user, "REGISTRAR_TRABAJADOR", "Personal", `Registrado trabajador ${worker.name} (${worker.curp}).`);
    this.saveData();
  }

  addAccessLog(log, user = "Control Acceso Garita") {
    log.id = "acc-" + Date.now().toString(36);
    log.timestamp = new Date().toISOString().replace("T", " ").substring(0, 19);
    this.data.accessLogs.unshift(log);
    this.logAudit(user, log.allowed ? "ACCESO_PERMITIDO" : "ACCESO_DENEGADO", "Control de Accesos", log.reason);
    this.saveData();
  }

  logAudit(user, action, module, details) {
    const entry = {
      id: "aud-" + Date.now().toString(36),
      timestamp: new Date().toISOString().replace("T", " ").substring(0, 19),
      user: user,
      role: window.currentUserRole || "Administrador",
      action: action,
      module: module,
      ip: "192.168.1." + Math.floor(Math.random() * 200 + 10),
      details: details
    };
    this.data.auditLogs.unshift(entry);
  }
}

window.store = new EnterpriseStore();
