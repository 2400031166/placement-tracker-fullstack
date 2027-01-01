import { useEffect, useMemo, useState } from 'react'
import './App.css'

const statuses = ['APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED', 'WITHDRAWN']
const statusLabels = {
  APPLIED: 'Applied',
  INTERVIEW: 'Interview',
  OFFER: 'Offer',
  REJECTED: 'Rejected',
  WITHDRAWN: 'Withdrawn',
}

function today() {
  const date = new Date()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

function newestFirst(applications) {
  return [...applications].sort((first, second) =>
    second.applicationDate.localeCompare(first.applicationDate),
  )
}

async function request(path, options) {
  const response = await fetch(path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  })
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}). Please try again.`)
  }
  return response.status === 204 ? null : response.json()
}

function App() {
  const [applications, setApplications] = useState([])
  const [form, setForm] = useState({
    companyName: '',
    jobTitle: '',
    applicationDate: today(),
    notes: '',
  })
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('ALL')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function loadApplications() {
      try {
        const results = await request('/api/applications')
        if (!cancelled) setApplications(results)
      } catch (loadError) {
        if (!cancelled) setError(loadError.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    loadApplications()
    return () => {
      cancelled = true
    }
  }, [])

  const counts = useMemo(() => ({
    total: applications.length,
    active: applications.filter(({ status }) =>
      ['APPLIED', 'INTERVIEW'].includes(status),
    ).length,
    offers: applications.filter(({ status }) => status === 'OFFER').length,
  }), [applications])

  const visibleApplications = applications.filter((application) => {
    const matchesStatus = filter === 'ALL' || application.status === filter
    const searchText = `${application.companyName} ${application.jobTitle}`.toLowerCase()
    return matchesStatus && searchText.includes(query.trim().toLowerCase())
  })

  async function addApplication(event) {
    event.preventDefault()
    try {
      setError('')
      const created = await request('/api/applications', {
        method: 'POST',
        body: JSON.stringify(form),
      })
      setApplications((current) => newestFirst([...current, created]))
      setForm({
        companyName: '',
        jobTitle: '',
        applicationDate: today(),
        notes: '',
      })
    } catch (submitError) {
      setError(submitError.message)
    }
  }

  async function updateStatus(id, status) {
    try {
      setError('')
      const updated = await request(`/api/applications/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      })
      setApplications((current) => newestFirst(
        current.map((application) => application.id === id ? updated : application),
      ))
    } catch (updateError) {
      setError(updateError.message)
    }
  }

  async function deleteApplication(id) {
    try {
      setError('')
      await request(`/api/applications/${id}`, { method: 'DELETE' })
      setApplications((current) => current.filter((application) => application.id !== id))
    } catch (deleteError) {
      setError(deleteError.message)
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Pathway home">
          <span className="brand-mark">P</span>
          <span>pathway</span>
        </a>
        <span className="workspace-label">PLACEMENT TRACKER</span>
      </header>

      <section className="welcome">
        <div>
          <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
          <h1>Keep your job search <em>moving.</em></h1>
          <p className="welcome-copy">Every opportunity, one clear view. Small steps add up.</p>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <span className="sun" />
          <span className="hill hill-back" />
          <span className="hill hill-front" />
          <span className="art-star">✳</span>
        </div>
      </section>

      {error && <p className="error-banner" role="alert">{error}</p>}

      <section className="overview" aria-label="Application overview">
        <article className="metric-card">
          <span className="metric-icon icon-total">↗</span>
          <span className="metric-label">Applications</span>
          <strong>{counts.total}</strong>
          <span className="metric-foot">in your pipeline</span>
        </article>
        <article className="metric-card">
          <span className="metric-icon icon-active">◷</span>
          <span className="metric-label">In progress</span>
          <strong>{counts.active}</strong>
          <span className="metric-foot">awaiting next steps</span>
        </article>
        <article className="metric-card">
          <span className="metric-icon icon-offer">✦</span>
          <span className="metric-label">Offers</span>
          <strong>{counts.offers}</strong>
          <span className="metric-foot">celebrations ahead</span>
        </article>
      </section>

      <section className="workspace">
        <div className="applications-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE BIG PICTURE</p>
              <h2>Your applications</h2>
            </div>
            <span className="list-count">{applications.length} total</span>
          </div>
          <div className="list-controls">
            <label className="search-box">
              <span aria-hidden="true">⌕</span>
              <input
                aria-label="Search applications"
                placeholder="Search companies or roles"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            <label className="filter-select">
              <span className="visually-hidden">Filter by status</span>
              <select value={filter} onChange={(event) => setFilter(event.target.value)}>
                <option value="ALL">All statuses</option>
                {statuses.map((status) => (
                  <option key={status} value={status}>{statusLabels[status]}</option>
                ))}
              </select>
            </label>
          </div>

          {loading ? (
            <div className="empty-state"><p>Loading your applications…</p></div>
          ) : visibleApplications.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">✳</span>
              <h3>{applications.length ? 'No matches this time' : 'Your next opportunity starts here'}</h3>
              <p>{applications.length ? 'Try a different search or status filter.' : 'Add your first application to start building your pipeline.'}</p>
            </div>
          ) : (
            <div className="application-list">
              {visibleApplications.map((application) => (
                <article className="application-row" key={application.id}>
                  <div className="company-monogram" aria-hidden="true">
                    {application.companyName.trim().charAt(0).toUpperCase()}
                  </div>
                  <div className="application-details">
                    <h3>{application.companyName}</h3>
                    <p>{application.jobTitle}</p>
                    {application.notes && <span className="application-note">{application.notes}</span>}
                  </div>
                  <div className="application-meta">
                    <time dateTime={application.applicationDate}>
                      {new Date(`${application.applicationDate}T00:00:00`).toLocaleDateString(
                        undefined,
                        { month: 'short', day: 'numeric', year: 'numeric' },
                      )}
                    </time>
                    <label className={`status-pill status-${application.status.toLowerCase()}`}>
                      <span className="visually-hidden">Status for {application.companyName}</span>
                      <select
                        aria-label={`Status for ${application.companyName}`}
                        value={application.status}
                        onChange={(event) => updateStatus(application.id, event.target.value)}
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>{statusLabels[status]}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <button
                    className="delete-button"
                    type="button"
                    aria-label={`Delete ${application.companyName} application`}
                    onClick={() => deleteApplication(application.id)}
                  >
                    ×
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>

        <aside className="add-panel">
          <div className="form-heading">
            <span className="form-icon">＋</span>
            <div>
              <p className="eyebrow">MAKE A MOVE</p>
              <h2>Add an application</h2>
            </div>
          </div>
          <form onSubmit={addApplication}>
            <label>
              Company
              <input
                required
                maxLength="120"
                placeholder="e.g. Acme Studio"
                value={form.companyName}
                onChange={(event) => setForm({ ...form, companyName: event.target.value })}
              />
            </label>
            <label>
              Role
              <input
                required
                maxLength="120"
                placeholder="e.g. Product designer"
                value={form.jobTitle}
                onChange={(event) => setForm({ ...form, jobTitle: event.target.value })}
              />
            </label>
            <label>
              Date applied
              <input
                type="date"
                value={form.applicationDate}
                onChange={(event) => setForm({ ...form, applicationDate: event.target.value })}
              />
            </label>
            <label>
              Notes <span className="optional-label">OPTIONAL</span>
              <textarea
                maxLength="2000"
                placeholder="A referral, a follow-up date, anything to remember…"
                rows="3"
                value={form.notes}
                onChange={(event) => setForm({ ...form, notes: event.target.value })}
              />
            </label>
            <button className="submit-button" type="submit">Add to my pipeline <span>→</span></button>
          </form>
          <p className="form-footnote">One step at a time. You’ve got this.</p>
        </aside>
      </section>

      <footer>Made for the work between where you are and where you want to be.</footer>
    </main>
  )
}

export default App
