function UserInput({ newUser, setNewUser, addUser }) {
  return (
    <>
      <input
        type="text"
        placeholder="Enter user name"
        value={newUser}
        onChange={(e) => setNewUser(e.target.value)}
      />

      <button onClick={addUser}>
        Add User
      </button>
    </>
  );
}

export default UserInput;
