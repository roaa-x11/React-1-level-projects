function LoginStatus({ name = "Roaa", isLoggedIn = false }) {
  if (isLoggedIn) {
    return <h1>Welcome, {name}!</h1>;
  } else {
    return (
        <>
      <button className="btn btn-success px-5 py-3 fs-4 " type="button">
        Log in
      </button>
      </>
    );
    
  }
}

export default LoginStatus;
