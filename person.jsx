import PropTypes from "prop-types";
function Person({ username = "roaa alali", isActive = false }) {
 
const welcome =  <h1 className="text-info">Hi, {username}.</h1>;
const login = <h1 className="text-danger">please log in.</h1>;
 
  return (
    isActive ? welcome : login
  );
}

Person.PropTypes = {
  username: PropTypes.string,
  isActive: PropTypes.bool,
};

export default Person;
