import Card from '../../components/ui/Card.jsx'
import EmptyState from '../../components/ui/EmptyState.jsx'
import PageHeader from '../../components/ui/PageHeader.jsx'
import './TenantPages.css'

function Dashboard({ tenant }) {
  const accountDetails = [
    { label: 'Tenant ID', value: tenant.tenantID },
    { label: 'Email address', value: tenant.email },
    { label: 'Contact number', value: tenant.contactNumber },
  ]

  return (
    <>
      <PageHeader
        eyebrow="Tenant dashboard"
        title={`Hello, ${tenant.fullName.split(' ')[0]}`}
        description="A clear overview of your boarding house account."
      />

      <section className="summary-grid" aria-label="Account overview">
        <Card className="summary-card">
          <p className="summary-card__label">Your room</p>
          {tenant.roomID ? (
            <>
              <strong className="summary-card__value">{tenant.roomID}</strong>
              <span className="summary-card__note">Assigned room</span>
            </>
          ) : (
            <>
              <strong className="summary-card__value">Not assigned</strong>
              <span className="summary-card__note">
                Room details will appear here once they are added to your account.
              </span>
            </>
          )}
        </Card>

        <Card className="summary-card">
          <p className="summary-card__label">Next payment</p>
          <strong className="summary-card__value">No payment details</strong>
          <span className="summary-card__note">
            Payment information will appear here when it is available.
          </span>
        </Card>
      </section>

      <section className="dashboard-lower">
        <Card>
          <div className="card-heading">
            <div>
              <h2>Recent activity</h2>
              <p>Updates to your boarding house account.</p>
            </div>
          </div>
          <EmptyState
            title="No recent updates"
            description="New account updates will appear here."
          />
        </Card>

        <Card>
          <div className="card-heading">
            <div>
              <h2>Account details</h2>
              <p>Your tenant profile information.</p>
            </div>
          </div>
          <dl className="account-details">
            {accountDetails.map((detail) => (
              <div className="account-details__row" key={detail.label}>
                <dt>{detail.label}</dt>
                <dd>{detail.value || 'Not provided'}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </section>
    </>
  )
}

export default Dashboard
