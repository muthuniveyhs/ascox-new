import { useState } from 'react'
import UserList from './components/UserList.jsx'
import RegistrationForm from './components/RegistrationForm.jsx'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('users')

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div>
            <p className="header-label">ASCOX – Web Developer Assessment</p>
            <h1 className="header-title">JavaScript & React Challenges</h1>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="tab-bar">
          <button
            className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            <span className="tab-number">01</span>
            User List App
          </button>
          <button
            className={`tab-btn ${activeTab === 'form' ? 'active' : ''}`}
            onClick={() => setActiveTab('form')}
          >
            <span className="tab-number">02</span>
            Registration Form
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'users' ? <UserList /> : <RegistrationForm />}
        </div>
      </main>
    </div>
  )
}

export default App
