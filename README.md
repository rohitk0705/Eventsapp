# Eventsapp

Eventsapp is a React Native (Expo) workshop project with role-based access:
- Student role: browse events, expand details, register, and view registered events.
- Admin role: browse events and create new events.

## What Is Implemented

- Authentication flow with role check (`user` or `admin`) on login.
- Signup flow with API response normalization.
- Stack navigation for `Login`, `Signup`, `Admin`, and `Student` routes.
- Bottom-tab navigation for student and admin areas.
- Event listing with expand/collapse cards and deadline sorting.
- Event registration for students with AsyncStorage caching per email.
- Pull-to-refresh on admin and student registered screens.

## Tech Stack

- Expo SDK 55
- React 19
- React Native 0.83
- React Navigation (native stack + bottom tabs)
- `@react-native-picker/picker`
- `@react-native-async-storage/async-storage`
- `expo-linear-gradient`
- Google Apps Script Web App backend

## Project Structure

```text
Eventsapp/
   App.js
   index.js
   app.json
   src/
      Api/
         Api.js
      Navigation/
         Approuter.js
         AdminTabs.js
         StudentTabs.js
      Screens/
         Login.js
         SignUp.js
         AdminHome.js
         CreateEvent.js
         StudentHome.js
         StudentRegistered.js
```

## Routing Overview

- Root stack (`src/Navigation/Approuter.js`):
   - `Login`
   - `Signup`
   - `Admin` (loads admin tabs)
   - `Student` (loads student tabs)

- Admin tabs (`src/Navigation/AdminTabs.js`):
   - `AdminHome`
   - `CreateEvent`

- Student tabs (`src/Navigation/StudentTabs.js`):
   - `studenthome`
   - `registered`

## Local Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm start
```

### 3. Run platform target

```bash
npm run android
```

```bash
npm run ios
```

```bash
npm run web
```

## API Configuration

Base URL is configured in `src/Api/Api.js` as `BASE_URL`.

The app expects a Google Apps Script Web App endpoint.

### GET-style actions

- `getUsers` (fallback: `users`)
- `getEvents` (fallback: `events`)
- `registered` (used in `StudentRegistered.js`)

### POST-style actions

`Api.js` sends POST requests as JSON with this shape:

```json
{
   "type": "<action>",
   "...": "payload"
}
```

Used actions:
- `signup`
- `createEvent`
- `registerEvent`

## Expected Data Notes

- User object fields used by app:
   - `name`, `email`, `password`, `role`
- Event object fields used by app:
   - `eventId`, `title`, `shortDesc`, `longDesc`, `outcome`, `deadline`
- Deadline is handled as date text and sorted with `new Date(deadline)`.

## Persistence Behavior

- Student registration IDs are cached using AsyncStorage key:
   - `registeredEvents_<user.email>`
- Backend remains source of truth for registered events list screen.

## Current NPM Scripts

- `npm start`
- `npm run android`
- `npm run ios`
- `npm run web`

## Troubleshooting

- If Metro serves stale bundle:

```bash
npx expo start -c
```

- If backend calls fail:
   - Confirm Apps Script deployment is active and public enough for your client.
   - Confirm each action returns JSON (not HTML).
   - Confirm action names exactly match what this app sends.

## License

This is a workshop/learning project.
