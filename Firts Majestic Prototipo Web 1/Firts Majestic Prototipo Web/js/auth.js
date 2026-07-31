/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Role-Based Access Control (RBAC) & Authentication Module
   ========================================================================== */

const ROLES = {
  ADMIN: "Administrador",
  SUPERVISOR: "Supervisor",
  RH: "Recursos Humanos",
  SEGURIDAD: "Seguridad Industrial",
  CONSULTA: "Consulta"
};

const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: {
    canEditCompanies: true,
    canEditContracts: true,
    canEditDocuments: true,
    canEditInsurance: true,
    canEditPersonnel: true,
    canManageAccess: true,
    canViewAudit: true,
    canExport: true,
    canUseAI: true
  },
  [ROLES.SUPERVISOR]: {
    canEditCompanies: true,
    canEditContracts: true,
    canEditDocuments: true,
    canEditInsurance: true,
    canEditPersonnel: false,
    canManageAccess: true,
    canViewAudit: true,
    canExport: true,
    canUseAI: true
  },
  [ROLES.RH]: {
    canEditCompanies: false,
    canEditContracts: false,
    canEditDocuments: true,
    canEditInsurance: false,
    canEditPersonnel: true,
    canManageAccess: false,
    canViewAudit: false,
    canExport: true,
    canUseAI: true
  },
  [ROLES.SEGURIDAD]: {
    canEditCompanies: false,
    canEditContracts: false,
    canEditDocuments: true,
    canEditInsurance: false,
    canEditPersonnel: true,
    canManageAccess: true,
    canViewAudit: true,
    canExport: true,
    canUseAI: true
  },
  [ROLES.CONSULTA]: {
    canEditCompanies: false,
    canEditContracts: false,
    canEditDocuments: false,
    canEditInsurance: false,
    canEditPersonnel: false,
    canManageAccess: false,
    canViewAudit: false,
    canExport: true,
    canUseAI: true
  }
};

class AuthManager {
  constructor() {
    this.currentRole = localStorage.getItem("FM_CURRENT_ROLE") || ROLES.ADMIN;
    this.currentUser = {
      name: "Ing. Guillermo Márquez",
      email: "guillermo.marquez@firstmajestic.com",
      unit: "Corporativo Durango / Mina San Dimas",
      role: this.currentRole
    };
    window.currentUserRole = this.currentRole;
  }

  setRole(newRole) {
    if (Object.values(ROLES).includes(newRole)) {
      this.currentRole = newRole;
      this.currentUser.role = newRole;
      window.currentUserRole = newRole;
      localStorage.setItem("FM_CURRENT_ROLE", newRole);
      
      // Notify application of role change
      if (window.appController) {
        window.appController.render();
      }
    }
  }

  hasPermission(permissionKey) {
    const permissions = ROLE_PERMISSIONS[this.currentRole];
    return permissions ? !!permissions[permissionKey] : false;
  }

  getRolesList() {
    return Object.values(ROLES);
  }
}

window.authManager = new AuthManager();
