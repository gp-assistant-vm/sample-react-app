import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [status, setStatus] = useState('Online')

  const toggleStatus = () => {
    setStatus((prev) => (prev === 'Online' ? 'Standby' : 'Online'))
  }

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        color: '#f8fafc',
        fontFamily:
          'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        padding: '1.5rem',
        margin: 0,
      }}
    >
      <section
        style={{
          width: '100%',
          maxWidth: '420px',
          background: 'rgba(30, 41, 59, 0.85)',
          border: '1px solid rgba(148, 163, 184, 0.2)',
          borderRadius: '16px',
          padding: '2rem',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.35)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1.25rem',
          }}
        >
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#94a3b8',
            }}
          >
            Assistant-VM
          </span>
          <button
            type="button"
            onClick={toggleStatus}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.25rem 0.75rem',
              borderRadius: '9999px',
              border: '1px solid rgba(148, 163, 184, 0.25)',
              background:
                status === 'Online'
                  ? 'rgba(16, 185, 129, 0.15)'
                  : 'rgba(245, 158, 11, 0.15)',
              color: status === 'Online' ? '#34d399' : '#fbbf24',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: status === 'Online' ? '#34d399' : '#fbbf24',
              }}
            />
            {status}
          </button>
        </div>

        <h1
          style={{
            margin: '0 0 0.5rem',
            fontSize: '1.6rem',
            fontWeight: 700,
            color: '#f8fafc',
          }}
        >
          Sample React App
        </h1>
        <p
          style={{
            margin: '0 0 1.75rem',
            fontSize: '0.95rem',
            lineHeight: 1.5,
            color: '#cbd5e1',
          }}
        >
          Served via Vite on port 5173. Use the controls below to test interactive
          state updates.
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'rgba(15, 23, 42, 0.6)',
            borderRadius: '12px',
            padding: '1rem 1.25rem',
            border: '1px solid rgba(148, 163, 184, 0.15)',
          }}
        >
          <div>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Counter</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 700 }}>{count}</div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              onClick={() => setCount((c) => c - 1)}
              style={{
                padding: '0.5rem 0.9rem',
                borderRadius: '8px',
                border: '1px solid rgba(148, 163, 184, 0.25)',
                background: '#1e293b',
                color: '#f8fafc',
                fontSize: '1rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
              aria-label="Decrement"
            >
              -
            </button>
            <button
              type="button"
              onClick={() => setCount((c) => c + 1)}
              style={{
                padding: '0.5rem 0.9rem',
                borderRadius: '8px',
                border: 'none',
                background: '#38bdf8',
                color: '#0f172a',
                fontSize: '1rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
              aria-label="Increment"
            >
              +
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
