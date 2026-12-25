insert into public.exercises (name, muscle_group) values
  ('Bench Press', 'Chest'),
  ('Incline Bench Press', 'Chest'),
  ('Back Squat', 'Legs'),
  ('Leg Press', 'Legs'),
  ('Bicep Curls', 'Arms'),
  ('Hammer Curls', 'Arms'),
  ('Tricep Pushdown', 'Arms'),
  ('Back Extension', 'Back'),s
  ('Pulldown', 'Back'),
  ('Shoulder Press', 'Shoulders'),
  ('Side Laterals', 'Shoulders'),
  ('Cable Crunch', 'Core'),
  ('Abdominal Crunch', 'Core')
on conflict (name) do nothing;