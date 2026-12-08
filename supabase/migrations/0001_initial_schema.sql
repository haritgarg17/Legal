-- 0001_initial_schema.sql
-- Complete pre-launch LegalTech SaaS market validation, readiness assessment,
-- waitlist, collaboration, analytics, and CRM database schema.

create extension if not exists "pgcrypto";

-- Helper trigger function for updated_at timestamps
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Admin Accounts (linked to Supabase Auth users)
create table if not exists public.admin_accounts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique not null references auth.users(id) on delete cascade,
  email text not null,
  display_name text not null,
  role text not null default 'researcher' check (role in ('super_admin', 'admin', 'researcher')),
  is_active boolean not null default true,
  last_login_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_admin_accounts_user_id on public.admin_accounts(user_id);

create trigger trg_admin_accounts_updated_at
  before update on public.admin_accounts
  for each row execute function public.set_updated_at();

-- 2. Business Profiles
create table if not exists public.business_profiles (
  id uuid primary key default gen_random_uuid(),
  company_name text,
  industry text not null,
  business_size text not null,
  employee_count_band text not null,
  business_structure text not null,
  location text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_business_profiles_industry on public.business_profiles(industry);
create index if not exists idx_business_profiles_size on public.business_profiles(business_size);

create trigger trg_business_profiles_updated_at
  before update on public.business_profiles
  for each row execute function public.set_updated_at();

-- 3. Leads (Unified lightweight CRM record)
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  business_profile_id uuid references public.business_profiles(id) on delete set null,
  full_name text,
  email text,
  phone_or_whatsapp text,
  company_name text,
  designation text,
  role_category text,
  primary_source text not null check (
    primary_source in ('survey', 'early_access', 'assessment', 'collaboration', 'contact', 'pilot')
  ),
  status text not null default 'new' check (
    status in (
      'new',
      'contacted',
      'qualified',
      'research_interview_scheduled',
      'pilot_interested',
      'pilot_onboarded',
      'converted',
      'not_interested'
    )
  ),
  tags text[] not null default '{}',
  assigned_to uuid references public.admin_accounts(id) on delete set null,
  next_follow_up_at timestamptz,
  is_qualified boolean not null default false,
  pilot_interested boolean not null default false,
  communication_consented boolean not null default false,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  referrer text,
  deletion_requested_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists idx_leads_email_unique
  on public.leads(lower(email))
  where email is not null;

create index if not exists idx_leads_status on public.leads(status);
create index if not exists idx_leads_source on public.leads(primary_source);
create index if not exists idx_leads_created_at on public.leads(created_at desc);
create index if not exists idx_leads_tags on public.leads using gin(tags);

create trigger trg_leads_updated_at
  before update on public.leads
  for each row execute function public.set_updated_at();

-- 4. Communication Consents (Audit trail)
create table if not exists public.communication_consents (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads(id) on delete cascade,
  email text,
  consented boolean not null,
  consent_scope text not null,
  consent_version text not null default 'v1-prelaunch',
  source_form text not null,
  ip_hash text,
  user_agent text,
  created_at timestamptz not null default now()
);

create index if not exists idx_consents_lead_id on public.communication_consents(lead_id);
create index if not exists idx_consents_email on public.communication_consents(lower(email));

-- 5. Market Validation & Customer Feedback Survey Responses
create table if not exists public.feedback_responses (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads(id) on delete set null,
  business_profile_id uuid references public.business_profiles(id) on delete set null,
  session_id text,
  is_anonymous boolean not null default false,
  -- Step 1
  company_name text,
  designation text not null,
  industry text not null,
  business_size text not null,
  employee_count_band text not null,
  business_location text not null,
  business_structure text not null,
  -- Step 2
  current_legal_management text not null,
  has_in_house_legal boolean not null default false,
  works_with_external_counsel boolean not null default false,
  legal_assistance_frequency text not null,
  biggest_challenges text[] not null default '{}',
  deadline_tracking_difficulty text not null,
  current_monthly_legal_spend text not null,
  -- Step 3
  preferred_features text[] not null default '{}',
  most_valuable_feature text not null,
  -- Step 4
  willingness_to_pay_tier text not null,
  -- Step 5
  participation_interests text[] not null default '{}',
  additional_suggestions text,
  communication_consented boolean not null default false,
  -- Attribution
  utm_source text,
  utm_medium text,
  utm_campaign text,
  submission_fingerprint text,
  created_at timestamptz not null default now()
);

create index if not exists idx_feedback_created_at on public.feedback_responses(created_at desc);
create index if not exists idx_feedback_industry on public.feedback_responses(industry);
create index if not exists idx_feedback_wtp on public.feedback_responses(willingness_to_pay_tier);
create index if not exists idx_feedback_challenges on public.feedback_responses using gin(biggest_challenges);
create index if not exists idx_feedback_features on public.feedback_responses using gin(preferred_features);

-- 6. Early Access Waiting List Registrations
create table if not exists public.early_access_registrations (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads(id) on delete set null,
  full_name text not null,
  company_name text,
  email text not null,
  phone text,
  professional_role text not null,
  areas_of_interest text[] not null default '{}',
  pilot_preference text not null default 'interested_later',
  communication_consented boolean not null default false,
  confirmation_email_sent boolean not null default false,
  confirmation_sent_at timestamptz,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists idx_early_access_email_unique
  on public.early_access_registrations(lower(email));
create index if not exists idx_early_access_role on public.early_access_registrations(professional_role);
create index if not exists idx_early_access_created_at on public.early_access_registrations(created_at desc);

create trigger trg_early_access_updated_at
  before update on public.early_access_registrations
  for each row execute function public.set_updated_at();

-- 7. Business Legal Readiness Assessment Responses
create table if not exists public.assessment_responses (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  business_profile_id uuid references public.business_profiles(id) on delete set null,
  industry text not null,
  company_size text not null,
  business_structure text not null,
  employee_count_band text not null,
  existing_legal_support text not null,
  contract_management_practice text not null,
  posh_awareness_status text not null,
  compliance_tracking_practice text not null,
  documentation_practice text not null,
  deadline_management_practice text not null,
  raw_answers jsonb not null default '{}'::jsonb,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  created_at timestamptz not null default now()
);

create index if not exists idx_assessment_responses_created_at on public.assessment_responses(created_at desc);

-- 8. Business Legal Readiness Assessment Results
create table if not exists public.assessment_results (
  id uuid primary key default gen_random_uuid(),
  assessment_response_id uuid not null references public.assessment_responses(id) on delete cascade,
  lead_id uuid references public.leads(id) on delete set null,
  overall_score integer not null check (overall_score >= 0 and overall_score <= 100),
  agreement_score integer not null check (agreement_score >= 0 and agreement_score <= 100),
  documentation_score integer not null check (documentation_score >= 0 and documentation_score <= 100),
  posh_score integer not null check (posh_score >= 0 and posh_score <= 100),
  compliance_score integer not null check (compliance_score >= 0 and compliance_score <= 100),
  readiness_tier text not null,
  suggested_improvements jsonb not null default '[]'::jsonb,
  email_delivery_requested boolean not null default false,
  requested_email text,
  email_sent_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_assessment_results_response_id on public.assessment_results(assessment_response_id);
create index if not exists idx_assessment_results_score on public.assessment_results(overall_score);

-- 9. Pilot Applications
create table if not exists public.pilot_applications (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads(id) on delete set null,
  source_table text not null check (source_table in ('survey', 'early_access', 'collaboration', 'direct')),
  source_record_id uuid,
  full_name text,
  company_name text,
  email text,
  phone text,
  industry text,
  company_size text,
  priority_focus text[] not null default '{}',
  notes text,
  pilot_stage text not null default 'applied' check (pilot_stage in ('applied', 'shortlisted', 'scheduled', 'onboarded', 'declined')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_pilot_applications_stage on public.pilot_applications(pilot_stage);
create index if not exists idx_pilot_applications_created_at on public.pilot_applications(created_at desc);

create trigger trg_pilot_applications_updated_at
  before update on public.pilot_applications
  for each row execute function public.set_updated_at();

-- 10. Collaboration Enquiries (Community & Ecosystem)
create table if not exists public.collaboration_enquiries (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads(id) on delete set null,
  full_name text not null,
  email text not null,
  phone text,
  organisation_or_practice text,
  participant_type text not null,
  enquiry_category text not null check (
    enquiry_category in (
      'product_feedback',
      'pilot_testing',
      'professional_collaboration',
      'industry_research',
      'feature_suggestions',
      'general_enquiries'
    )
  ),
  message text not null,
  communication_consented boolean not null default false,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  created_at timestamptz not null default now()
);

create index if not exists idx_collab_category on public.collaboration_enquiries(enquiry_category);
create index if not exists idx_collab_created_at on public.collaboration_enquiries(created_at desc);

-- 11. General Contact & Data Rights Enquiries
create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads(id) on delete set null,
  full_name text not null,
  email text not null,
  phone text,
  company_name text,
  enquiry_type text not null check (
    enquiry_type in (
      'general_enquiry',
      'collaboration',
      'pilot_testing',
      'feature_suggestion',
      'data_deletion_request',
      'privacy_request'
    )
  ),
  subject text not null,
  message text not null,
  communication_consented boolean not null default false,
  status text not null default 'open' check (status in ('open', 'in_review', 'resolved')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_contact_enquiries_type on public.contact_enquiries(enquiry_type);
create index if not exists idx_contact_enquiries_created_at on public.contact_enquiries(created_at desc);

create trigger trg_contact_enquiries_updated_at
  before update on public.contact_enquiries
  for each row execute function public.set_updated_at();

-- 12. CRM Lead Follow-up Records
create table if not exists public.lead_follow_ups (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  admin_account_id uuid references public.admin_accounts(id) on delete set null,
  note text not null,
  status_from text,
  status_to text,
  follow_up_date timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_lead_follow_ups_lead_id on public.lead_follow_ups(lead_id, created_at desc);

-- 13. Privacy-Conscious Website Analytics Events
create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  event_name text not null,
  page_path text not null default '/',
  section text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  referrer text,
  device_type text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_analytics_event_name on public.analytics_events(event_name, created_at desc);
create index if not exists idx_analytics_session_id on public.analytics_events(session_id);
create index if not exists idx_analytics_utm_source on public.analytics_events(utm_source);
