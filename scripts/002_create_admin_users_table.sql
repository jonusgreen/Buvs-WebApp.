-- Create admin_users table for admin authentication
create table if not exists public.admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text not null,
  role text not null default 'admin' check (role in ('admin', 'super_admin')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table public.admin_users enable row level security;

-- Create policy for admins to view all admin users
create policy "Admins can view all admin users"
  on public.admin_users for select
  using (auth.uid() = id);

-- Create policy for admins to update their own profile
create policy "Admins can update their own profile"
  on public.admin_users for update
  using (auth.uid() = id);

-- Create index
create index if not exists admin_users_email_idx on public.admin_users(email);

-- Create trigger for updated_at
create trigger admin_users_updated_at
  before update on public.admin_users
  for each row
  execute function public.handle_updated_at();
