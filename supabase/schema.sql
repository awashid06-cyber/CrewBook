-- CrewBook initial schema
-- Run in Supabase SQL Editor. Row Level Security is enabled on every table.
-- Each signed-in user can access only records they own.

create table if not exists public.workers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  name text not null,
  phone text,
  role text not null default 'Other',
  project text,
  daily_rate numeric(12,2) not null default 0 check (daily_rate >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  name text not null,
  client text,
  location text,
  status text not null default 'Planning',
  budget numeric(14,2) not null default 0 check (budget >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.attendance (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  worker_id uuid not null references public.workers(id) on delete cascade,
  work_date date not null default current_date,
  status text not null check (status in ('Present','Late','Absent','Leave')),
  overtime_hours numeric(6,2) not null default 0 check (overtime_hours >= 0),
  created_at timestamptz not null default now(),
  unique (worker_id, work_date)
);

create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  title text not null,
  category text not null default 'Other',
  amount numeric(14,2) not null check (amount >= 0),
  expense_date date not null default current_date,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.payroll_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  worker_id uuid not null references public.workers(id) on delete cascade,
  period_start date not null,
  period_end date not null,
  gross_amount numeric(14,2) not null default 0 check (gross_amount >= 0),
  advance_amount numeric(14,2) not null default 0 check (advance_amount >= 0),
  paid_amount numeric(14,2) not null default 0 check (paid_amount >= 0),
  created_at timestamptz not null default now(),
  check (period_end >= period_start)
);

alter table public.workers enable row level security;
alter table public.projects enable row level security;
alter table public.attendance enable row level security;
alter table public.expenses enable row level security;
alter table public.payroll_entries enable row level security;

drop policy if exists "Users manage own workers" on public.workers;
create policy "Users manage own workers" on public.workers for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "Users manage own projects" on public.projects;
create policy "Users manage own projects" on public.projects for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "Users manage own attendance" on public.attendance;
create policy "Users manage own attendance" on public.attendance for all to authenticated
  using (user_id = (select auth.uid())) with check (
    user_id = (select auth.uid()) and exists (
      select 1 from public.workers w
      where w.id = worker_id and w.user_id = (select auth.uid())
    )
  );

drop policy if exists "Users manage own expenses" on public.expenses;
create policy "Users manage own expenses" on public.expenses for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "Users manage own payroll" on public.payroll_entries;
create policy "Users manage own payroll" on public.payroll_entries for all to authenticated
  using (user_id = (select auth.uid())) with check (
    user_id = (select auth.uid()) and exists (
      select 1 from public.workers w
      where w.id = worker_id and w.user_id = (select auth.uid())
    )
  );

create index if not exists workers_user_id_idx on public.workers(user_id);
create index if not exists projects_user_id_idx on public.projects(user_id);
create index if not exists attendance_user_date_idx on public.attendance(user_id, work_date);
create index if not exists expenses_user_date_idx on public.expenses(user_id, expense_date);
create index if not exists payroll_user_period_idx on public.payroll_entries(user_id, period_start, period_end);
