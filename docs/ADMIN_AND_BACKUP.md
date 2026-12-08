# Secure Admin Setup, Security Controls & Database Backup Guide

## 1. Provisioning Admin Accounts (RBAC)

Access to `/admin`, `/admin/analytics`, `/admin/leads`, `/admin/submissions`, and `/api/admin/*` requires **both**:
1. A valid Supabase Auth user (`auth.users`)
2. An active matching row in `public.admin_accounts` with `is_active = true`.

### Step-by-Step Setup
1. Open your Supabase Project Dashboard -> **Authentication -> Users -> Add User** and create an email/password account (do not use weak passwords; enable MFA in Supabase Auth settings for production admins).
2. Copy the newly created user's `UUID`.
3. Open **SQL Editor** and run:
   ```sql
   insert into public.admin_accounts (user_id, email, display_name, role, is_active)
   values (
     'PASTE_AUTH_USER_UUID_HERE',
     'admin@yourdomain.invalid',
     'Primary Research Admin',
     'super_admin',
     true
   );
   ```
4. Available roles:
   - `super_admin`: Full CRM read/write and `admin_accounts` management
   - `admin`: Full CRM read/write, lead assignment, status updates, notes, and exports
   - `researcher`: Read-only access to Overview, Analytics, Leads, and Submissions (`PATCH /api/admin/leads/[id]` returns `403 Forbidden`)

---

## 2. Database Backup & Recovery Strategy

### Automated Managed Backups (Supabase)
- **Supabase Pro / Team Plans**: Daily automated backups + Point-in-Time Recovery (PITR) are managed automatically in **Project Settings -> Database -> Backups**.
- **Supabase Free Tier**: Scheduled automated backups are not included by default; run manual logical backups regularly via `pg_dump` or GitHub Actions cron.

### Manual / Scheduled Logical Backup (`pg_dump`)
Use your direct PostgreSQL connection string from **Supabase Settings -> Database** (never commit credentials):
```bash
# Schema + Data compressed backup
pg_dump "postgresql://postgres:[DB-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres" \
  --format=custom \
  --no-owner \
  --no-acl \
  --file="backup-$(date +%Y%m%d-%H%M).dump"
```

### Restoring from Backup
```bash
pg_restore \
  --dbname="postgresql://postgres:[DB-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres" \
  --clean --if-exists --no-owner --no-acl \
  backup-YYYYMMDD-HHMM.dump
```

### Lightweight CRM Backup via Export
Authenticated admins can export filtered or complete CRM lead tables directly from `/admin/leads` as **CSV** (formula-injection sanitized) or **Excel (`.xlsx`)** via `/api/admin/export`.

---

## 3. Pre-Deployment Security & Compliance Checklist

- [ ] `SUPABASE_SERVICE_ROLE_KEY` is configured **only** in server environment variables (never `NEXT_PUBLIC_*`).
- [ ] `PRIVACY_HASH_SALT` is replaced with a cryptographically random 32+ character string.
- [ ] Migrations `0001_initial_schema.sql` and `0002_rls_policies.sql` are applied and RLS is verified enabled on every `public.*` table.
- [ ] Placeholder entity/controller strings (`NEXT_PUBLIC_DATA_CONTROLLER_LABEL`, `NEXT_PUBLIC_JURISDICTION_LABEL`, `NEXT_PUBLIC_CONTACT_EMAIL`) are populated and reviewed by legal counsel before public launch.
- [ ] Upstash Redis (`UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`) is configured if expecting multi-region serverless scaling so rate limits share state across Vercel edge/serverless instances.
