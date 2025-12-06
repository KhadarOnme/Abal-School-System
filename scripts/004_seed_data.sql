-- Insert sample subjects
insert into public.subjects (subject_name, subject_code, description) values
  ('Mathematics', 'MATH101', 'Basic and advanced mathematics'),
  ('English', 'ENG101', 'English language and literature'),
  ('Science', 'SCI101', 'General science and physics'),
  ('History', 'HIST101', 'World and local history'),
  ('Geography', 'GEO101', 'Physical and human geography'),
  ('Computer Science', 'CS101', 'Introduction to computing'),
  ('Physical Education', 'PE101', 'Sports and physical fitness'),
  ('Art', 'ART101', 'Visual arts and creativity')
on conflict (subject_code) do nothing;
