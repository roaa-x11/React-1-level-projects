import { useEffect, useState } from "react";

function FetchUsersUseEffect() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => console.log("Error fetching data", error));
  }, []);

  return (
    <div>
      <h2>users list</h2>

      {loading ? (
        <p>loading...</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>{user.name} <strong>/</strong>{user.email}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FetchUsersUseEffect;
