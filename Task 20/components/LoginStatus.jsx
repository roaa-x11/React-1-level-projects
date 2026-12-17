import PropTypes from "prop-types";

function LoginStatus({ name = "dana", isLoggedIn = false }) {
  if (isLoggedIn) {
    return <h2>Welcome, {name}!</h2>;
  } else {
    return (
      <form className="login-form">
        <input type="text" placeholder="Enter your name" />
        <input type="password" placeholder="Password" />
        <button type="button">Log in</button>
      </form>
    );
  }
}

LoginStatus.propTypes = {
  name: PropTypes.string,
  isLoggedIn: PropTypes.bool,
};

export default LoginStatus;