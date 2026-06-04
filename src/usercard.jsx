function UserCard(props) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
      <h2 className="text-xl font-bold text-purple-700 mb-2">
        {props.user.name}
      </h2>
      <p className="text-gray-600">📧 {props.user.email}</p>
      <p className="text-gray-600">📍 {props.user.address.city}</p>
    </div>
  );
}

export default UserCard;
