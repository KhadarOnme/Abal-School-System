-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create enum for user roles
create type user_role as enum ('admin', 'teacher', 'student', 'parent');

-- Create enum for gender
create type gender_type as enum ('male', 'female', 'other');

-- Create enum for attendance status
create type attendance_status as enum ('present', 'absent', 'late', 'excused');

-- Create enum for fee status
create type fee_status as enum ('paid', 'pending', 'overdue', 'partial');

-- Profiles table (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text not null,
  phone text,
  role user_role not null,
  avatar_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Students table
create table if not exists public.students (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade,
  student_id text unique not null,
  full_name text not null,
  date_of_birth date not null,
  gender gender_type not null,
  address text,
  phone text,
  email text,
  parent_id uuid references public.profiles(id),
  class_id uuid,
  enrollment_date date default current_date,
  status text default 'active',
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Teachers table
create table if not exists public.teachers (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade,
  teacher_id text unique not null,
  full_name text not null,
  date_of_birth date,
  gender gender_type not null,
  phone text not null,
  email text unique not null,
  address text,
  qualification text,
  subject_specialization text,
  hire_date date default current_date,
  status text default 'active',
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Classes table
create table if not exists public.classes (
  id uuid primary key default uuid_generate_v4(),
  class_name text not null,
  grade_level text not null,
  section text,
  teacher_id uuid references public.teachers(id),
  room_number text,
  capacity integer,
  academic_year text not null,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Add foreign key to students table
alter table public.students 
  add constraint fk_students_class 
  foreign key (class_id) references public.classes(id);

-- Subjects table
create table if not exists public.subjects (
  id uuid primary key default uuid_generate_v4(),
  subject_name text not null,
  subject_code text unique not null,
  description text,
  created_at timestamp with time zone default now()
);

-- Class subjects (many-to-many relationship)
create table if not exists public.class_subjects (
  id uuid primary key default uuid_generate_v4(),
  class_id uuid references public.classes(id) on delete cascade,
  subject_id uuid references public.subjects(id) on delete cascade,
  teacher_id uuid references public.teachers(id),
  created_at timestamp with time zone default now(),
  unique(class_id, subject_id)
);

-- Attendance table
create table if not exists public.attendance (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid references public.students(id) on delete cascade,
  class_id uuid references public.classes(id),
  date date not null,
  status attendance_status not null,
  remarks text,
  marked_by uuid references public.teachers(id),
  created_at timestamp with time zone default now(),
  unique(student_id, date)
);

-- Grades table
create table if not exists public.grades (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid references public.students(id) on delete cascade,
  subject_id uuid references public.subjects(id),
  class_id uuid references public.classes(id),
  exam_type text not null, -- 'midterm', 'final', 'quiz', 'assignment'
  exam_name text not null,
  marks_obtained numeric(5,2) not null,
  total_marks numeric(5,2) not null,
  grade text,
  exam_date date,
  remarks text,
  teacher_id uuid references public.teachers(id),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Timetable table
create table if not exists public.timetable (
  id uuid primary key default uuid_generate_v4(),
  class_id uuid references public.classes(id) on delete cascade,
  subject_id uuid references public.subjects(id),
  teacher_id uuid references public.teachers(id),
  day_of_week integer not null check (day_of_week between 0 and 6), -- 0=Sunday, 6=Saturday
  start_time time not null,
  end_time time not null,
  room_number text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Fees table
create table if not exists public.fees (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid references public.students(id) on delete cascade,
  fee_type text not null, -- 'tuition', 'transport', 'library', 'exam', 'other'
  amount numeric(10,2) not null,
  due_date date not null,
  status fee_status default 'pending',
  paid_amount numeric(10,2) default 0,
  payment_date date,
  payment_method text,
  remarks text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Announcements table
create table if not exists public.announcements (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  content text not null,
  target_audience text not null, -- 'all', 'students', 'teachers', 'parents'
  posted_by uuid references public.profiles(id),
  is_active boolean default true,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create indexes for better performance
create index idx_students_class on public.students(class_id);
create index idx_students_parent on public.students(parent_id);
create index idx_attendance_student on public.attendance(student_id);
create index idx_attendance_date on public.attendance(date);
create index idx_grades_student on public.grades(student_id);
create index idx_fees_student on public.fees(student_id);
create index idx_timetable_class on public.timetable(class_id);
