import { useState } from "react";
import UserList from "./components/UserList";
import UserInput from "./components/UserInput";

function App() {
  // Users state
  const [users, setUsers] = useState([
    { id: 1, name: "Uday" },
    { id: 2, name: "Rahul" },
    { id: 3, name: "Anita" }
  ]);

  // Add user input state
  const [newUser, setNewUser] = useState("");

  // Search state
  const [search, setSearch] = useState("");

  // Add user function
  const addUser = () => {
    if (newUser.trim() === "") return;

    const newUserObj = {
      id: Date.now(),
      name: newUser
    };

    setUsers([...users, newUserObj]);
    setNewUser("");
  };

  // Filtered users (derived data)
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>User List App</h1>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br /><br />

      {/* Add User Component */}
      <UserInput
        newUser={newUser}
        setNewUser={setNewUser}
        addUser={addUser}
      />

      <br />

      {/* User List Component */}
      <UserList users={filteredUsers} />
    </div>
  );
}

export default App;
