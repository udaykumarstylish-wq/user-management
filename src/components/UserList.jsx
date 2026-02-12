function UserList({ users }) {
  if (users.length === 0) {
    return <p>No users found Please check!</p>;
  }

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default UserList;
