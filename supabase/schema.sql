-- ---------- exercises ----------
-- Shared catalog: any logged-in user can read, nobody can write from the app
create table public.exercises (
  id           uuid primary key default gen_random_uuid(),
  name         text not null unique,
  muscle_group text
);

alter table public.exercises enable row level security;

create policy "exercises: read for authenticated"
  on public.exercises for select
  to authenticated
  using (true);

-- ---------- workouts ----------
-- Users have full access to their own workouts only
create table public.workouts (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  started_at timestamptz not null default now(),
  notes      text check (char_length(notes) <= 500)
);

alter table public.workouts enable row level security;

create policy "workouts: owner full access"
  on public.workouts for all
  to authenticated
  using ( user_id = auth.uid() )
  with check ( user_id = auth.uid() );

-- ---------- sets ----------
-- Users can only access sets that belong to their own workouts
create table public.sets (
  id          uuid primary key default gen_random_uuid(),
  workout_id  uuid not null references public.workouts(id) on delete cascade,
  exercise_id uuid not null references public.exercises(id),
  set_number  int,
  reps        int not null check (reps > 0 and reps <= 1000),
  weight_kg   numeric not null check (weight_kg >= 0 and weight_kg <= 1000),
  created_at  timestamptz not null default now()
);

alter table public.sets enable row level security;

create policy "sets: owner via workout"
  on public.sets for all
  to authenticated
  using (
    exists (
      select 1 from public.workouts w
      where w.id = sets.workout_id
        and w.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.workouts w
      where w.id = sets.workout_id
        and w.user_id = auth.uid()
    )
  );

-- ---------- indexes ----------
-- Speed up the app's most common queries
create index workouts_user_started_idx on public.workouts (user_id, started_at);
create index sets_workout_idx          on public.sets (workout_id);