-- 0002_rls_policies.sql
-- Strict Row-Level Security (RLS) for all pre-launch tables.
-- Public visitors NEVER query or mutate PII tables directly via Supabase anon key.
-- All public form writes occur via hardened Next.js server API routes after Zod validation,
-- rate limiting, and spam verification. Authenticated active admins receive scoped access.

create or replace function public.is_active_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_accounts
    where user_id = auth.uid()
      and is_active = true
  );
$$;

create or replace function public.has_admin_write_role()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_accounts
    where user_id = auth.uid()
      and is_active = true
      and role in ('super_admin', 'admin')
  );
$$;

-- Enable RLS across all tables
alter table public.admin_accounts enable row level security;
alter table public.business_profiles enable row level security;
alter table public.leads enable row level security;
alter table public.communication_consents enable row level security;
alter table public.feedback_responses enable row level security;
alter table public.early_access_registrations enable row level security;
alter table public.assessment_responses enable row level security;
alter table public.assessment_results enable row level security;
alter table public.pilot_applications enable row level security;
alter table public.collaboration_enquiries enable row level security;
alter table public.contact_enquiries enable row level security;
alter table public.lead_follow_ups enable row level security;
alter table public.analytics_events enable row level security;

-- Admin Accounts policies
create policy "Admins can view own or team admin records"
  on public.admin_accounts for select
  to authenticated
  using (auth.uid() = user_id or public.is_active_admin());

create policy "Super admins manage admin accounts"
  on public.admin_accounts for all
  to authenticated
  using (
    exists (
      select 1 from public.admin_accounts a
      where a.user_id = auth.uid() and a.is_active = true and a.role = 'super_admin'
    )
  )
  with check (
    exists (
      select 1 from public.admin_accounts a
      where a.user_id = auth.uid() and a.is_active = true and a.role = 'super_admin'
    )
  );

-- Active Admin Read Policies for all research & lead tables
create policy "Active admins read business_profiles"
  on public.business_profiles for select to authenticated using (public.is_active_admin());

create policy "Active admins read leads"
  on public.leads for select to authenticated using (public.is_active_admin());

create policy "Active write-admins update leads"
  on public.leads for update to authenticated
  using (public.has_admin_write_role())
  with check (public.has_admin_write_role());

create policy "Active admins read consents"
  on public.communication_consents for select to authenticated using (public.is_active_admin());

create policy "Active admins read feedback"
  on public.feedback_responses for select to authenticated using (public.is_active_admin());

create policy "Active admins read early access"
  on public.early_access_registrations for select to authenticated using (public.is_active_admin());

create policy "Active admins read assessment responses"
  on public.assessment_responses for select to authenticated using (public.is_active_admin());

create policy "Active admins read assessment results"
  on public.assessment_results for select to authenticated using (public.is_active_admin());

create policy "Active admins read pilot applications"
  on public.pilot_applications for select to authenticated using (public.is_active_admin());

create policy "Active write-admins update pilot applications"
  on public.pilot_applications for update to authenticated
  using (public.has_admin_write_role())
  with check (public.has_admin_write_role());

create policy "Active admins read collaboration enquiries"
  on public.collaboration_enquiries for select to authenticated using (public.is_active_admin());

create policy "Active admins read contact enquiries"
  on public.contact_enquiries for select to authenticated using (public.is_active_admin());

create policy "Active write-admins update contact enquiries"
  on public.contact_enquiries for update to authenticated
  using (public.has_admin_write_role())
  with check (public.has_admin_write_role());

create policy "Active admins read follow ups"
  on public.lead_follow_ups for select to authenticated using (public.is_active_admin());

create policy "Active write-admins insert follow ups"
  on public.lead_follow_ups for insert to authenticated
  with check (public.has_admin_write_role());

create policy "Active admins read analytics events"
  on public.analytics_events for select to authenticated using (public.is_active_admin());
