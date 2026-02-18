import { useState } from 'react'
import './App.css'

function App() {
  const [loginOpen, setLoginOpen] = useState(false)
  const [registerOpen, setRegisterOpen] = useState(false)
  const [dashboardOpen, setDashboardOpen] = useState(false)

  return (
    <>
      <button onClick={() => {
        setLoginOpen(true)
        setRegisterOpen(false)
        setDashboardOpen(false)
      }}>
        Open Login Part
      </button>

      <button onClick={() => {
        setRegisterOpen(true)
        setLoginOpen(false)
        setDashboardOpen(false)
      }}>
        Open Registration Part
      </button>

      {/* LOGIN MODAL */}
      {loginOpen && (
        <div className="overlay">
          <div className="modal">
            <h2>Login</h2>
            <input type="text" placeholder="Username" /><br />
            <input type="password" placeholder="Password" />

            <div className="actions">
              <button onClick={() => setLoginOpen(false)}>Cancel</button>
              <button onClick={() => {
                setLoginOpen(false)
                setDashboardOpen(true)
              }}>
                Login
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REGISTRATION MODAL */}
      {registerOpen && (
        <div className="overlay">
          <div className="modal">
            <h2>Registration</h2>
            <input type="text" placeholder="Username" /><br />
            <input type="password" placeholder="Password" />

            <div className="actions">
              <button onClick={() => setRegisterOpen(false)}>Cancel</button>
              <button>Registration</button>
            </div>
          </div>
        </div>
      )}

      {/* DASHBOARD */}
      {dashboardOpen && (
        <div className="dashboard">
          <h1>Welcome to Dashboard </h1>
          <button onClick={() => setDashboardOpen(false)}>
            Logout
          </button>
        </div>
      )}
    </>
  )
}

export default App