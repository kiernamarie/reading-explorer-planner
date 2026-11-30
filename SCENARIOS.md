# React Capstone: Provided Application Scenarios

Pick one scenario and copy its user, goal, and core flow into the Proposal page of your submission template.

All four are fictional practice situations, not real clients, so there is nothing to research and no one to interview. Every scenario uses the same requirements and rubric. You may change names, wording, and colors, but keep every required item from the project. Optional extra features do not replace required work.

**Suggested architecture and data.**

Possible component jobs include SharedLayout, Navigation, CatalogPage, RecordCard, DetailPage, CollectionPage, EntryForm, and StatusMessage. Use at least six purposeful components besides `App`; the suggested names are not required. Identify the owner of the collection and form state, the props passed down, and the callbacks that report actions.

These JSON files are the data source for every scenario. They are already in `public/data/` in the starter. Fetch yours asynchronously with the base path, such as `${import.meta.env.BASE_URL}data/books.json`, so it works in development and on your live site; importing the file does not count as asynchronous loading.

- Keep loading, success, empty, error, and recovery distinct.
- Use [empty](public/data/empty.json) and [incomplete](public/data/incomplete.json) to test deliberate boundaries.
- For a failed request, turn on Offline in the DevTools Network tab or use a temporary path that does not exist, then restore the correct path.
- Use an `id` from your data and an `id` that does not exist to check your parameter route.
- Do not present the fictional data as real public-service information.

**Begin and check the core.**

1. Choose your scenario and copy its user goal and core flow into your Proposal.
2. Record the included and excluded features and your data file.
3. Draw the four-route map and the component and state map.
4. Build a runnable shell and deploy it before expanding the feature.
5. Complete one browse, detail, form, and collection flow.
6. Check direct visits, refresh and history, valid and invalid forms, request states, keyboard and focus, and narrow, medium, and wide layouts.
7. Write at least five meaningful automated tests that protect that behavior.
8. Improve the first release candidate using an actual test or feedback finding, and record how you checked it.
9. Rehearse tracing the core flow through your code and explaining a small change.

Completing a provided scenario still requires your own code, tests, decisions, observations, and live defense. Local storage, custom hooks, logins, and extra features are not additional requirements.

## Reading Explorer and Planner (Recommended)

- Who uses it: Alex, a reader choosing fictional books and planning a short reading session.
- Goal: Browse and search books, open one book's details, add a planned reading entry, and review the plan.
- Supplied data: [Fictional books](public/data/books.json), in `public/data/books.json`.
- Suggested routes: /books; /books/:id; /plan; /plan/new; a separate not-found route.
- Form fields: book selection and planned minutes; reject a missing book and an invalid duration.
- Four display fields: title, creator, category, and estimated minutes.
- Out of scope: real accounts, purchases, and private reading records.

## Community Activity Organizer

- Who uses it: Casey, a volunteer comparing fictional activities and organizing a personal practice schedule.
- Goal: Browse activities, inspect one activity, add a schedule entry, and review the schedule.
- Supplied data: [Fictional activities](public/data/events.json), in `public/data/events.json`.
- Suggested routes: /activities; /activities/:id; /schedule; /schedule/new; not-found.
- Form fields: activity selection and a short scheduling note; require an existing activity and meaningful text.
- Four display fields: title, creator, category, and estimated minutes.
- Out of scope: real registrations, attendance records, and booking services.

## Hobby-Resource Collection

- Who uses it: Ren, a club member finding practice resources and organizing a collection.
- Goal: Browse resources, inspect details, add a resource with a note, and review the chosen collection.
- Supplied data: [Fictional resources](public/data/resources.json), in `public/data/resources.json`.
- Suggested routes: /resources; /resources/:id; /collection; /collection/new; not-found.
- Form fields: resource selection and a personal practice note; validate both.
- Four display fields: title, creator, category, and estimated minutes.
- Out of scope: accounts, paid subscriptions, and real member records.

## Game-Session Planner

- Who uses it: Taylor, a fictional club member choosing a practice game and planning a session.
- Goal: Browse and search games, inspect one game's details, add a planned session, and review the plan.
- Supplied data: [Fictional games](public/data/games.json), in `public/data/games.json`.
- Suggested routes: /games; /games/:id; /sessions; /sessions/new; not-found.
- Form fields: game selection and planned minutes; reject a missing game and an invalid duration.
- Four display fields: title, creator, category, and estimated minutes.
- Out of scope: real bookings, member records, payments, and accounts.
