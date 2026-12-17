import avatarOne from "../../assets/avatarOne.jpg";
function UserInfo(data) {
  return (
    <div className="user-info">
      <img src={avatarOne} alt="avatar" className="image-avatar" />

      <div className="about-user" style={{ fontSize: "18px" }}>
        <p>
          {" "}
          <strong>Name :</strong> {data.userData.name}{" "}
        </p>
        <p>
          {" "}
          <strong>Age :</strong>
          {data.userData.age}{" "}
        </p>
        <p>
          {" "}
          <strong>Email :</strong> {data.userData.email}{" "}
        </p>
      </div>
    </div>
  );
}

export default UserInfo;
