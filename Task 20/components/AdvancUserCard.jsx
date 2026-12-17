import PropTypes from "prop-types";

function AdvanceUserCard({
  userData = {
    name: "Unknown User",
    age: 0,
    jobTitle: "",
    image: "",
  },
}) {
  const { name = "Unknown User", age = 0, jobTitle, image } = userData;

  return (
    <div className="advanced-card">
      {image ? (
        <img src={image} alt="avatar" className="advanced-card-image" />
      ) : (
        <p className="advanced-card-missing">No image available</p>
      )}

      <div className="advanced-card-content">
        <h3>{name}</h3>
        <p>
          <strong>Age:</strong> {age}
        </p>

        {jobTitle ? (
          <p>
            <strong>Job Title:</strong> {jobTitle}
          </p>
        ) : (
          <p>Job title not provided</p>
        )}
      </div>
    </div>
  );
}

AdvanceUserCard.propTypes = {
  userData: PropTypes.object,
};

export default AdvanceUserCard;
