// Reusable ProfileCard component using props

function ProfileCard({ name, role, email, color }) {
  return (
    <div className="profile-card">

      <div
        className="profile-header"
        style={{ backgroundColor: color }}
      ></div>

      <div
        className="profile-avatar"
        style={{ backgroundColor: color }}
      >
        <div className="avatar-head"></div>
        <div className="avatar-body"></div>
      </div>

      <div className="profile-details">

        <h3>{name}</h3>

        <p className="profile-role">{role}</p>

        <hr/>

        <span className="email-label">Email</span>

        <p className="profile-email">{email}</p>

      </div>

    </div>
  );
}

// Main Task 1 component

function ProfileTask() {
  return (
    <div className="profile-container">

      <ProfileCard
        name="Sherin Anaya"
        role="Frontend Developer"
        email="sherin.anaya@example.com"
        color="#625CEB"
      />

      <ProfileCard
        name="Sharon Andrea"
        role="Backend Developer"
        email="sharon.andrea@example.com"
        color="#E83E91"
      />

      <ProfileCard
        name="Jerry Hilfiger"
        role="Full Stack Developer"
        email="jerry.hilfiger@example.com"
        color="#10B981"
      />

    </div>
  );
}

export default ProfileTask;
