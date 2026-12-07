
export default function ProfileCard() {
  return (
    <div className="profile-card" id="profile">

      <div className="cover-photo">
        <img
          src="/profile.jpg"
          alt="Profile"
          className="profile-image"
        />
      </div>

      <h1 className="profile-name">
        Имя Фамилия
      </h1>

      <p className="profile-job">
        Student | Web Developer
      </p>

      <div className="profile-info" id="about">
        <p>
          <strong>University:</strong> BGU
        </p>

        <p>
          <strong>Speciality:</strong> IT
        </p>

        <p>
          <strong>Email:</strong> example@gmail.com
        </p>

        <p>
          <strong>Location:</strong> Kyrgyzstan
        </p>
      </div>

      <div className="profile-buttons">
        <button className="btn">
          Follow
        </button>

        <a
          href="mailto:example@gmail.com"
          className="btn btn-outline"
        >
          Message
        </a>
      </div>

      <div className="social-links">
        <a href="https://github.com/" target="_blank">
          GitHub
        </a>

        <a href="https://instagram.com/" target="_blank">
          Instagram
        </a>
      </div>

    </div>
  );
}
