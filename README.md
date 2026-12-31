# GymLog

[![CI](https://github.com/valm10/gymlog/actions/workflows/ci.yml/badge.svg)](https://github.com/valm10/gymlog/actions/workflows/ci.yml)
![Expo SDK 58](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20RLS-3FCF8E?logo=supabase&logoColor=white)

A workout tracker for iOS, Android and the web. Log sets as you train, see your training days on a calendar, and time your rest between sets.

**[Try the live app →](https://gymlogvercel.vercel.app)**
**[Download the Android APK →](https://expo.dev/accounts/vitoralm10/projects/gymlog/builds/1fc99594-d187-402d-a362-13cd88c6218e)** (open on an Android phone, or scan the QR code there)

Press **Demo login (for recruiters)** on the login screen to explore it with sample data. No sign-up needed.

<p align="center">
  <img src="src/assets/Screenshot-home.PNG" alt="Home screen with training calendar" width="260" />
  <img src="src/assets/Screenshot-loginput.PNG" alt="Workout log screen" width="260" />
  <img src="src/assets/Screenshot-settings.PNG" alt="Settings and help screen" width="260" />
</p>

## Features

- **Training calendar:** days you trained are marked; tap a day to see what you did.
- **Workout log:** pick an exercise and log reps and weight; sets are grouped by exercise.
- **Rest timer:** 60, 90 and 120 second presets, with a notification when rest is over (on phones).
- **Progress per exercise:** your personal best and your best set on each day, shown as bars.
- **Safe editing:** long-press a set to delete it, or delete a whole day's workout, always with a confirmation first.
- **Accounts:** email sign-up, login and password reset by email, with each user's data kept private.
- **Runs everywhere:** one codebase for iOS, Android and the web.

## Tech stack

| Area     | Tools                                              |
| -------- | -------------------------------------------------- |
| App      | React Native 0.88, Expo SDK 58, React Navigation 7 |
| Language | TypeScript (strict mode, no `any`)                 |
| Backend  | Supabase: Postgres, Auth, Row Level Security       |
| Quality  | ESLint, Prettier, Jest, GitHub Actions CI          |
| Hosting  | Vercel (web), continuous deployment from `main`    |

## Architecture

```
src/
├── pages/        Screens (login, home, log, day, settings, help)
├── components/   Reusable UI (Button, Input, BottomTimer, CustomTabBar, Toast)
├── services/     Data access, one file per table: auth, exercises, workouts, sets
├── lib/          Helpers: Supabase client, dates, alerts, errors, notifications
├── types/        Database types generated from the Supabase schema
└── routes/       Navigation: login flow vs. signed-in app
supabase/
├── schema.sql    Tables, Row Level Security policies, indexes
└── seed.sql      Exercise catalog
```

Screens never talk to the database directly. They call functions in `services/`, which use a Supabase client typed from the real database schema, so a wrong column name is a compile error instead of a runtime bug.

## Security

- **Row Level Security on every table.** Users can only read and change their own workouts and sets; ownership of a set is checked through its workout. The exercise catalog is read-only from the app.
- **Database checks.** Reps must be above 0 and weight can't be negative, enforced in Postgres as well as in the app, so the API can't be used to bypass them.
- **No secrets in the client.** The app only uses Supabase's publishable key, which is safe to expose because RLS does the protecting. Real config lives in environment variables, never in git.
- **Secure session storage.** Login sessions are kept in the phone's encrypted keychain (Expo SecureStore) on iOS and Android.
- **Security headers** on the web build: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy`.

## Quality

Every push to `main` runs lint, the type check and the tests in GitHub Actions. If they pass, Vercel deploys the web app automatically.

```bash
npm run lint        # ESLint
npm run typecheck   # TypeScript, no emit
npm test            # Jest (timezone pinned to Europe/Dublin)
```

The date helpers are tested against the Irish summer-time edge case that once put just-after-midnight workouts on the wrong day.

## Run it locally

**You need:** Node 22, npm, and Expo Go on your phone or an iOS/Android simulator.

1. Create a free [Supabase](https://supabase.com) project, then run `supabase/schema.sql` and `supabase/seed.sql` in its SQL Editor.
2. Copy the environment file and add your project URL and publishable key:
   ```bash
   cp .env.example .env
   ```
3. Install and start:
   ```bash
   npm install
   npm run start     # scan the QR code with Expo Go
   npm run web       # or open it in the browser
   ```

## Roadmap

- [x] Progress per exercise (best set over time)
- [x] Delete a whole workout
- [x] Password reset
- [x] Android APK build with EAS
- [ ] Rest timer that stays in view while you scroll
- [ ] Muscle map with a level for each muscle

## Contact

Built by **Vitor Medeiros**, final-year Computer Science student at Griffith College Dublin.
[LinkedIn](https://www.linkedin.com/in/vitor-lopes-medeiros) · [Email](mailto:vitorlopesmed@gmail.com) · [GitHub](https://github.com/valm10)
