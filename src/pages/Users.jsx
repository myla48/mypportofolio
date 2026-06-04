import { useState, useEffect } from "react";
import UserCard from "../UserCard.jsx";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-blue-100 p-8">
      <h1 className="text-4xl font-bold text-blue-600 text-center mb-8">
        Users
      </h1>
      {loading && <p className="text-center text-gray-500">Loading...</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {!loading &&
          users.map(function (user) {
            return <UserCard key={user.id} user={user} />;
          })}
      </div>
    </div>
  );
}

export default Users;
