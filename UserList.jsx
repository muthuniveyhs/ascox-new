import { useState, useEffect } from 'react'
import './UserList.css'

// Simulated API fetch — mirrors a real fetch() call structure
function fetchUsers() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: 'Arjun Mehta',   email: 'arjun.mehta@mail.com',  role: 'Engineer',  city: 'Chennai' },
        { id: 2, name: 'Priya Nair',    email: 'priya.nair@mail.com',   role: 'Designer',  city: 'Bangalore' },
        { id: 3, name: 'Rahul Verma',   email: 'rahul.v@mail.com',      role: 'PM',        city: 'Mumbai' },
        { id: 4, name: 'Sneha Iyer',    email: 'sneha.i@mail.com',      role: 'Engineer',  city: 'Pune' },
        { id: 5, name: 'Kiran Das',     email: 'kiran.d@mail.com',      role: 'Analyst',   city: 'Hyderabad' },
        { id: 6, name: 'Meera Pillai',  email: 'meera.p@mail.com',      role: 'Designer',  city: 'Kochi' },
        { id: 7, name: 'Vikram Rao',    email: 'vikram.r@mail.com',     role: 'Engineer',  city: 'Delhi' },
        { id: 8, name: 'Ananya Sharma', email: 'ananya.s@mail.com',     role: 'Analyst',   city: 'Kolkata' },
      ])
    }, 1500)
  })
}

function getInitials(name) {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

const ROLE_STYLES = {
  Engineer: { bg: '#eff6ff', color: '#1d4ed8' },
  Designer: { bg: '#faf5ff', color: '#7e22ce' },
  PM:       { bg: '#f0fdf4', color: '#15803d' },
  Analyst:  { bg: '#fff7ed', color: '#c2410c' },
}

const AVATAR_COLORS = [
  { bg: '#dbeafe', color: '#1e40af' },
  { bg: '#ede9fe', color: '#5b21b6' },
  { bg: '#dcfce7', color: '#166534' },
  { bg: '#fce7f3', color: '#9d174d' },
  { bg: '#ffedd5', color: '#9a3412' },
]

function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner" aria-label="Loading users" />
      <p className="loading-text">Fetching users…</p>
    </div>
  )
}

function UserCard({ user, index }) {
  const avatarStyle = AVATAR_COLORS[index % AVATAR_COLORS.length]
  const roleStyle = ROLE_STYLES[user.role] || { bg: '#f1f5f9', color: '#475569' }

  return (
    <div className="user-card">
      <div className="user-avatar" style={{ background: avatarStyle.bg, color: avatarStyle.color }}>
        {getInitials(user.name)}
      </div>
      <div className="user-info">
        <p className="user-name">{user.name}</p>
        <p className="user-email">{user.email}</p>
      </div>
      <div className="user-meta">
        <span className="role-badge" style={{ background: roleStyle.bg, color: roleStyle.color }}>
          {user.role}
        </span>
        <p className="user-city">{user.city}</p>
      </div>
    </div>
  )
}

export default function UserList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')

  useEffect(() => {
    setLoading(true)
    fetchUsers()
      .then((data) => {
        setUsers(data)
        setLoading(false)
      })
      .catch(() => {
        setError('Failed to load users. Please try again.')
        setLoading(false)
      })
  }, [])

  const filteredUsers = users.filter((user) => {
    const query = search.toLowerCase()
    return (
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.role.toLowerCase().includes(query) ||
      user.city.toLowerCase().includes(query)
    )
  })

  return (
    <div className="userlist">
      <div className="userlist-header">
        <div>
          <h2 className="section-title">User List</h2>
          <p className="section-desc">Fetched from API with live search filtering</p>
        </div>
        {!loading && (
          <span className="count-badge">
            {filteredUsers.length} / {users.length} users
          </span>
        )}
      </div>

      <div className="search-wrapper">
        <svg className="search-icon" viewBox="0 0 20 20" fill="none">
          <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          className="search-input"
          placeholder="Search by name, email, role, or city…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          disabled={loading}
          aria-label="Search users"
        />
        {search && (
          <button className="search-clear" onClick={() => setSearch('')} aria-label="Clear search">
            ✕
          </button>
        )}
      </div>

      {loading && <LoadingSpinner />}

      {error && <p className="error-msg">{error}</p>}

      {!loading && !error && filteredUsers.length === 0 && (
        <div className="empty-state">
          <p className="empty-title">No users found</p>
          <p className="empty-sub">No results for "{search}" — try a different search term.</p>
        </div>
      )}

      {!loading && !error && filteredUsers.length > 0 && (
        <div className="user-list">
          {filteredUsers.map((user, index) => (
            <UserCard key={user.id} user={user} index={index} />
          ))}
        </div>
      )}
    </div>
  )
}
