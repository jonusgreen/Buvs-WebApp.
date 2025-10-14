-- Create policies for admins to manage applications
-- Admins can view all applications
create policy "Admins can view all applications"
  on public.applications for select
  using (
    exists (
      select 1 from public.admin_users
      where admin_users.id = auth.uid()
    )
  );

-- Admins can update applications (change status, etc.)
create policy "Admins can update applications"
  on public.applications for update
  using (
    exists (
      select 1 from public.admin_users
      where admin_users.id = auth.uid()
    )
  );

-- Admins can delete applications
create policy "Admins can delete applications"
  on public.applications for delete
  using (
    exists (
      select 1 from public.admin_users
      where admin_users.id = auth.uid()
    )
  );
