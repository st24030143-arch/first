-- ============================================================================
-- CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
-- PostgreSQL / Supabase Database Schema DDL Script
-- ============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. COMPANIES (Empresas Contratistas)
CREATE TABLE IF NOT EXISTS public.companies (
    id VARCHAR(50) PRIMARY KEY DEFAULT ('comp-' || substring(md5(random()::text) from 1 for 8)),
    name VARCHAR(255) NOT NULL,
    rfc VARCHAR(13) NOT NULL UNIQUE,
    representative VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    address TEXT,
    category VARCHAR(100) NOT NULL CHECK (category IN (
        'Operación Minera y Exploración',
        'Mantenimiento Mecánico y Eléctrico',
        'Logística',
        'Seguridad y Medio Ambiente',
        'Servicios Generales'
    )),
    subcategory VARCHAR(100),
    status VARCHAR(50) NOT NULL DEFAULT 'Activo' CHECK (status IN ('Activo', 'En Revisión', 'Bloqueado', 'Suspendido')),
    logo TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_companies_rfc ON public.companies(rfc);
CREATE INDEX idx_companies_category ON public.companies(category);
CREATE INDEX idx_companies_status ON public.companies(status);

-- 2. CONTRACTS (Contratos)
CREATE TABLE IF NOT EXISTS public.contracts (
    id VARCHAR(50) PRIMARY KEY DEFAULT ('cnt-' || substring(md5(random()::text) from 1 for 8)),
    company_id VARCHAR(50) NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    number VARCHAR(100) NOT NULL UNIQUE,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    amount NUMERIC(15, 2) NOT NULL DEFAULT 0.00,
    currency VARCHAR(10) NOT NULL DEFAULT 'USD',
    responsible VARCHAR(255) NOT NULL,
    pdf_url TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'Activo' CHECK (status IN ('Activo', 'Por Vencer', 'Vencido', 'En Renovación', 'Cancelado')),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_contracts_company ON public.contracts(company_id);
CREATE INDEX idx_contracts_end_date ON public.contracts(end_date);
CREATE INDEX idx_contracts_status ON public.contracts(status);

-- 3. DOCUMENTS (Expediente Digital PDF)
CREATE TABLE IF NOT EXISTS public.documents (
    id VARCHAR(50) PRIMARY KEY DEFAULT ('doc-' || substring(md5(random()::text) from 1 for 8)),
    company_id VARCHAR(50) NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    type VARCHAR(100) NOT NULL,
    number VARCHAR(100) NOT NULL,
    issue_date DATE NOT NULL,
    expiry_date DATE NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'Vigente' CHECK (status IN ('Vigente', 'Por Vencer', 'Vencido', 'Rechazado')),
    pdf_url TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_documents_company ON public.documents(company_id);
CREATE INDEX idx_documents_expiry ON public.documents(expiry_date);

-- 4. INSURANCES (Pólizas de Seguro)
CREATE TABLE IF NOT EXISTS public.insurances (
    id VARCHAR(50) PRIMARY KEY DEFAULT ('ins-' || substring(md5(random()::text) from 1 for 8)),
    company_id VARCHAR(50) NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    insurer VARCHAR(255) NOT NULL,
    policy_number VARCHAR(100) NOT NULL UNIQUE,
    type VARCHAR(150) NOT NULL,
    coverage_amount NUMERIC(15, 2) NOT NULL DEFAULT 0.00,
    currency VARCHAR(10) NOT NULL DEFAULT 'USD',
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'Vigente' CHECK (status IN ('Vigente', 'Por Vencer', 'Vencido')),
    pdf_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_insurances_company ON public.insurances(company_id);
CREATE INDEX idx_insurances_end_date ON public.insurances(end_date);

-- 5. WORKERS (Personal Contratista)
CREATE TABLE IF NOT EXISTS public.workers (
    id VARCHAR(50) PRIMARY KEY DEFAULT ('wrk-' || substring(md5(random()::text) from 1 for 8)),
    company_id VARCHAR(50) NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    curp VARCHAR(18) NOT NULL UNIQUE,
    position VARCHAR(150) NOT NULL,
    phone VARCHAR(50),
    photo TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'Permitido' CHECK (status IN ('Permitido', 'Denegado', 'Suspendido')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_workers_curp ON public.workers(curp);
CREATE INDEX idx_workers_company ON public.workers(company_id);

-- 6. TRAININGS (Capacitaciones & DC-3 STPS)
CREATE TABLE IF NOT EXISTS public.trainings (
    id VARCHAR(50) PRIMARY KEY DEFAULT ('trn-' || substring(md5(random()::text) from 1 for 8)),
    worker_id VARCHAR(50) NOT NULL REFERENCES public.workers(id) ON DELETE CASCADE,
    course_name VARCHAR(255) NOT NULL,
    instructor VARCHAR(255) NOT NULL,
    issue_date DATE NOT NULL,
    expiry_date DATE NOT NULL,
    certificate_pdf TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'Vigente' CHECK (status IN ('Vigente', 'Por Vencer', 'Vencido')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_trainings_worker ON public.trainings(worker_id);
CREATE INDEX idx_trainings_expiry ON public.trainings(expiry_date);

-- 7. ACCESS LOGS (Control de Accesos a Garitas y Bocaminas)
CREATE TABLE IF NOT EXISTS public.access_logs (
    id VARCHAR(50) PRIMARY KEY DEFAULT ('acc-' || substring(md5(random()::text) from 1 for 8)),
    worker_id VARCHAR(50) REFERENCES public.workers(id) ON DELETE SET NULL,
    company_id VARCHAR(50) REFERENCES public.companies(id) ON DELETE SET NULL,
    site VARCHAR(150) NOT NULL,
    allowed BOOLEAN NOT NULL DEFAULT true,
    reason TEXT,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_access_timestamp ON public.access_logs(timestamp);
CREATE INDEX idx_access_allowed ON public.access_logs(allowed);

-- 8. AUDIT LOGS (Bitácora de Auditoría del Sistema)
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id VARCHAR(50) PRIMARY KEY DEFAULT ('aud-' || substring(md5(random()::text) from 1 for 8)),
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    username VARCHAR(150) NOT NULL,
    role VARCHAR(100) NOT NULL,
    action VARCHAR(100) NOT NULL,
    module VARCHAR(100) NOT NULL,
    ip_address VARCHAR(50),
    details TEXT,
    payload_before JSONB,
    payload_after JSONB
);

CREATE INDEX idx_audit_timestamp ON public.audit_logs(timestamp);

-- ROW LEVEL SECURITY (RLS) POLICIES FOR SUPABASE
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.insurances ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trainings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.access_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Allow read access to authenticated users
CREATE POLICY "Public Read Access" ON public.companies FOR SELECT USING (true);
CREATE POLICY "Public Read Access Contracts" ON public.contracts FOR SELECT USING (true);
CREATE POLICY "Public Read Access Docs" ON public.documents FOR SELECT USING (true);
CREATE POLICY "Public Read Access Insurances" ON public.insurances FOR SELECT USING (true);
CREATE POLICY "Public Read Access Workers" ON public.workers FOR SELECT USING (true);
CREATE POLICY "Public Read Access AccessLogs" ON public.access_logs FOR SELECT USING (true);
