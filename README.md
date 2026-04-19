# ASCOX – Web Developer Assessment
### JavaScript & React Challenges

---

## Challenges

### Challenge 1 – User List App
- Fetches user data from a simulated async API
- Displays a loading spinner while data is fetching
- Live search filter — filters by name, email, role, and city
- Empty state when no results match the search query
- Error state handling

### Challenge 2 – Registration Form
- Fields: Name, Email, Password
- Validation: required fields, email format regex, password min 8 chars
- Errors appear on blur (not on first render)
- Password strength indicator (Weak / Fair / Strong)
- Show/hide password toggle
- Submit button disabled until all fields are valid
- Success message on valid submission with reset option

---

## Tech Stack
- **React 18** (functional components + hooks)
- **Vite** (build tool)
- Vanilla CSS (no UI libraries — demonstrates raw CSS skills)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Project Structure

```
src/
├── components/
│   ├── UserList.jsx          # Challenge 1
│   ├── UserList.css
│   ├── RegistrationForm.jsx  # Challenge 2
│   └── RegistrationForm.css
├── App.jsx                   # Tab navigation
├── App.css
├── main.jsx
└── index.css                 # Global variables & reset
```

## Key React Concepts Used
- `useState` — form state, search query, loading/error states
- `useEffect` — simulating async API fetch on component mount
- Controlled inputs with `onChange`
- Derived state for validation (errors computed from field values, not stored separately)
- Conditional rendering for loading, error, empty, and success states
- Component composition (FormField, UserCard, SuccessMessage)
