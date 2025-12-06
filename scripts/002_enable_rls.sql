-- Enable Row Level Security on all tables
alter table public.profiles enable row level security;
alter table public.students enable row level security;
alter table public.teachers enable row level security;
alter table public.classes enable row level security;
alter table public.subjects enable row level security;
alter table public.class_subjects enable row level security;
alter table public.attendance enable row level security;
alter table public.grades enable row level security;
alter table public.timetable enable row level security;
alter table public.fees enable row level security;
alter table public.announcements enable row level security;

-- Profiles policies
create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Admins can view all profiles"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

create policy "Admins can insert profiles"
  on public.profiles for insert
  with check (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Students policies
create policy "Students can view their own data"
  on public.students for select
  using (user_id = auth.uid());

create policy "Parents can view their children's data"
  on public.students for select
  using (parent_id = auth.uid());

create policy "Teachers can view all students"
  on public.students for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role in ('teacher', 'admin')
    )
  );

create policy "Admins can manage students"
  on public.students for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Teachers policies
create policy "Teachers can view their own data"
  on public.teachers for select
  using (user_id = auth.uid());

create policy "Everyone can view teachers"
  on public.teachers for select
  using (true);

create policy "Admins can manage teachers"
  on public.teachers for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Classes policies
create policy "Everyone can view classes"
  on public.classes for select
  using (true);

create policy "Teachers and admins can manage classes"
  on public.classes for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role in ('teacher', 'admin')
    )
  );

-- Subjects policies
create policy "Everyone can view subjects"
  on public.subjects for select
  using (true);

create policy "Admins can manage subjects"
  on public.subjects for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Class subjects policies
create policy "Everyone can view class subjects"
  on public.class_subjects for select
  using (true);

create policy "Teachers and admins can manage class subjects"
  on public.class_subjects for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role in ('teacher', 'admin')
    )
  );

-- Attendance policies
create policy "Students can view their own attendance"
  on public.attendance for select
  using (
    student_id in (
      select id from public.students where user_id = auth.uid()
    )
  );

create policy "Parents can view their children's attendance"
  on public.attendance for select
  using (
    student_id in (
      select id from public.students where parent_id = auth.uid()
    )
  );

create policy "Teachers can view and manage attendance"
  on public.attendance for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role in ('teacher', 'admin')
    )
  );

-- Grades policies
create policy "Students can view their own grades"
  on public.grades for select
  using (
    student_id in (
      select id from public.students where user_id = auth.uid()
    )
  );

create policy "Parents can view their children's grades"
  on public.grades for select
  using (
    student_id in (
      select id from public.students where parent_id = auth.uid()
    )
  );

create policy "Teachers can manage grades"
  on public.grades for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role in ('teacher', 'admin')
    )
  );

-- Timetable policies
create policy "Everyone can view timetable"
  on public.timetable for select
  using (true);

create policy "Teachers and admins can manage timetable"
  on public.timetable for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role in ('teacher', 'admin')
    )
  );

-- Fees policies
create policy "Students can view their own fees"
  on public.fees for select
  using (
    student_id in (
      select id from public.students where user_id = auth.uid()
    )
  );

create policy "Parents can view their children's fees"
  on public.fees for select
  using (
    student_id in (
      select id from public.students where parent_id = auth.uid()
    )
  );

create policy "Admins can manage fees"
  on public.fees for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Announcements policies
create policy "Everyone can view active announcements"
  on public.announcements for select
  using (is_active = true);

create policy "Admins can manage announcements"
  on public.announcements for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );
