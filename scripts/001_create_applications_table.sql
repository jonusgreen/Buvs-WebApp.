-- Create applications table to store student applications
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  -- Personal Information
  surname text not null,
  given_name text not null,
  other_names text,
  date_of_birth date not null,
  gender text not null check (gender in ('Male', 'Female', 'Other')),
  nationality text not null,
  national_id text,
  
  -- Contact Information
  email text not null,
  phone text not null,
  address text not null,
  district text not null,
  country text not null,
  
  -- Next of Kin
  kin_name text not null,
  kin_relationship text not null,
  kin_phone text not null,
  kin_address text not null,
  
  -- Application Details
  program_type text not null check (program_type in ('Technical', 'Business', 'Non-formal')),
  course_level text not null check (course_level in ('Certificate', 'Diploma')),
  course_name text not null,
  
  -- Status and Metadata
  status text not null default 'pending' check (status in ('pending', 'under_review', 'approved', 'rejected')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table public.applications enable row level security;

-- Create policy to allow anyone to insert applications (public form submission)
create policy "Anyone can submit applications"
  on public.applications for insert
  with check (true);

-- Create policy to allow users to view their own applications by email
create policy "Users can view their own applications"
  on public.applications for select
  using (email = current_setting('request.jwt.claims', true)::json->>'email');

-- Create indexes for better query performance
create index if not exists applications_email_idx on public.applications(email);
create index if not exists applications_status_idx on public.applications(status);
create index if not exists applications_created_at_idx on public.applications(created_at desc);

-- Create updated_at trigger
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger applications_updated_at
  before update on public.applications
  for each row
  execute function public.handle_updated_at();
