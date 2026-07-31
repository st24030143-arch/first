-- ============================================================================
-- CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
-- Initial Seed Data Script
-- ============================================================================

INSERT INTO public.companies (id, name, rfc, representative, email, phone, address, category, subcategory, status, logo, notes) VALUES
('comp-001', 'Perforaciones Diamante del Norte S.A. de C.V.', 'PDN080412KH9', 'Ing. Roberto Garza Sada', 'rgarza@perforacionesnorte.com.mx', '+52 618 123 4567', 'Av. Minerales 405, Zona Industrial, Durango, Dgo.', 'Operación Minera y Exploración', 'Perforación a diamante', 'Activo', 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=120&auto=format&fit=crop&q=60', 'Contratista principal para exploración profunda en Mina San Dimas.'),
('comp-002', 'Desarrollos y Soporte Minero Durango S.C.', 'DSM1209018A2', 'Lic. María Elena Torres', 'contacto@desarrollosmineros.mx', '+52 618 811 9020', 'Carr. Parral Km 12.5, Victoria de Durango', 'Operación Minera y Exploración', 'Fortificación y soporte', 'Activo', 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?w=120&auto=format&fit=crop&q=60', 'Especialistas en colocación de malla y ademe con concreto lanzado (Shotcrete).'),
('comp-003', 'Electromecánica Minera de la Sierra S.A.', 'EMS990315TL4', 'Ing. Carlos Mendoza Ruiz', 'cmendoza@ems-sierra.com', '+52 674 862 0110', 'Calle Mina La Encantada #88, Ocampo, Coahuila', 'Mantenimiento Mecánico y Eléctrico', 'Electricidad de alta tensión', 'Activo', 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=120&auto=format&fit=crop&q=60', 'Encargados del subestación eléctrica en Santa Elena.'),
('comp-004', 'Transportes de Mineral y Concentrados de Sonora', 'TMC1507204M1', 'Don Fernando Beltrán', 'fbeltran@transmineral.com.mx', '+52 662 250 4030', 'Blvd. Solidaridad 1100, Hermosillo, Sonora', 'Logística', 'Transporte de concentrado', 'Activo', 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=120&auto=format&fit=crop&q=60', 'Flota de góndolas para acarreo hacia fundición.'),
('comp-005', 'Seguridad Privada y Blindaje Industrial VIGIL', 'SPB0411309K2', 'Capitán Jorge Valenzuela', 'jvalenzuela@vigilseguridad.com', '+52 618 813 4455', 'Calle Hidalgo 214, Centro, Durango', 'Seguridad y Medio Ambiente', 'Seguridad privada', 'Bloqueado', 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=120&auto=format&fit=crop&q=60', 'BLOQUEADO TEMPORALMENTE: Póliza de responsabilidad civil vencida y falta de certificación SEDENA.');

INSERT INTO public.contracts (id, company_id, number, start_date, end_date, amount, currency, responsible, pdf_url, status, notes) VALUES
('cnt-101', 'comp-001', 'FM-SD-2024-089', '2024-01-01', '2026-08-25', 1450000.00, 'USD', 'Ing. Alejandro Morales', 'CONTRATO_FM_SD_2024_089.pdf', 'Por Vencer', 'Contrato de perforación barrenación profunda 5,000m.'),
('cnt-102', 'comp-002', 'FM-SE-2024-012', '2024-02-15', '2026-12-31', 890000.00, 'USD', 'Ing. Fernando Castro', 'CONTRATO_FM_SE_2024_012.pdf', 'Activo', 'Suministro e instalación de anclas split set y varilla corrugada.'),
('cnt-103', 'comp-003', 'FM-LE-2023-104', '2023-11-01', '2026-07-15', 320000.00, 'USD', 'Ing. Mario Zavala', 'CONTRATO_FM_LE_2023_104.pdf', 'Vencido', 'Mantenimiento preventivo subestación de 115kV.');

INSERT INTO public.insurances (id, company_id, insurer, policy_number, type, coverage_amount, currency, start_date, end_date, status, pdf_url) VALUES
('ins-801', 'comp-001', 'AXA Seguros México S.A.', 'POL-AXA-990812-M', 'Responsabilidad Civil Minera y Subterránea', 5000000.00, 'USD', '2025-08-15', '2026-08-15', 'Por Vencer', 'POLIZA_AXA_PERFORACIONES.pdf'),
('ins-802', 'comp-002', 'GNP Seguros', 'GNP-MIN-441029', 'Seguro de Accidentes de Trabajo Minero', 2500000.00, 'USD', '2025-10-01', '2026-10-01', 'Vigente', 'POLIZA_GNP_DESARROLLOS.pdf');

INSERT INTO public.workers (id, company_id, name, curp, position, phone, photo, status) VALUES
('wrk-301', 'comp-001', 'Juan Pedro Morales Luna', 'MOLJ880412HDFR09', 'Perforista Señor Subterráneo', '+52 618 901 1122', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&auto=format&fit=crop&q=60', 'Permitido'),
('wrk-303', 'comp-003', 'Héctor Manuel Solares', 'SOHM850319HSLN08', 'Ingeniero Liniero de Alta Tensión', '+52 674 102 9944', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60', 'Denegado');
