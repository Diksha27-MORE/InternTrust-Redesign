import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import './Dashboard.css'

function Dashboard() {
  return (
    <div className="dashboard-page">

      <Sidebar activePage="dashboard" />

      <main className="dashboard-main">

        {/* Header */}
        <header className="dashboard-header">

          <div>
            <span className="dashboard-label">
              DASHBOARD
            </span>

            <h1>
              Good morning 👋
            </h1>

            <p>
              Check an opportunity before you apply.
            </p>
          </div>

          <div className="dashboard-user">

            <div className="user-avatar">
              U
            </div>

            <div>
              <strong>User</strong>
              <span>Student</span>
            </div>

          </div>

        </header>


        {/* Analyze Card */}
        <section className="analyze-card">

          <div className="analyze-card-content">

            <span className="dashboard-label">
              QUICK CHECK
            </span>

            <h2>
              Is this internship safe?
            </h2>

            <p>
              Paste a job or internship URL and
              InternTrust will analyze it for potential risks.
            </p>

            <div className="url-input-wrapper">

              <input
                type="text"
                placeholder="Paste internship or job URL..."
              />

              <Link
                to="/analyze"
                className="primary-btn"
              >
                Analyze →
              </Link>

            </div>

          </div>

          <div className="analyze-decoration">
            <div className="shield">
              🛡
            </div>
          </div>

        </section>


        {/* Stats */}
        <section className="dashboard-stats">

          <div className="dashboard-stat-card">

            <span>Total checks</span>

            <strong>
              24
            </strong>

            <small>
              Opportunities analyzed
            </small>

          </div>


          <div className="dashboard-stat-card">

            <span>Safe opportunities</span>

            <strong className="safe-number">
              18
            </strong>

            <small>
              Low-risk results
            </small>

          </div>


          <div className="dashboard-stat-card">

            <span>Potential risks</span>

            <strong className="warning-number">
              6
            </strong>

            <small>
              Need your attention
            </small>

          </div>

        </section>


        {/* Recent Activity */}
        <section className="recent-section">

          <div className="section-top">

            <div>

              <span className="dashboard-label">
                ACTIVITY
              </span>

              <h2>
                Recent checks
              </h2>

            </div>

            <Link to="/history">
              View history →
            </Link>

          </div>


          <div className="recent-table">

            <div className="recent-row header-row">

              <span>
                Opportunity
              </span>

              <span>
                Date
              </span>

              <span>
                Risk score
              </span>

              <span>
                Status
              </span>

            </div>


            <div className="recent-row">

              <span>
                Marketing Intern
              </span>

              <span>
                Today
              </span>

              <span>
                87/100
              </span>

              <span className="status safe">
                Low risk
              </span>

            </div>


            <div className="recent-row">

              <span>
                Software Developer Intern
              </span>

              <span>
                Yesterday
              </span>

              <span>
                54/100
              </span>

              <span className="status warning">
                Review
              </span>

            </div>


            <div className="recent-row">

              <span>
                Data Analyst Internship
              </span>

              <span>
                2 days ago
              </span>

              <span>
                18/100
              </span>

              <span className="status danger">
                Suspicious
              </span>

            </div>

          </div>

        </section>

      </main>

    </div>
  )
}

export default Dashboard