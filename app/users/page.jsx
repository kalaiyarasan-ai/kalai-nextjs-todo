const users = [
  { id: 1, name: "michael", email: "michael@example.com" },
  { id: 2, name: "jack ", email: "jack@example.com" },
  { id: 3, name: "lucifer", email: "lucifer@example.com" },
];

export default function UsersPage() {
  return (
    <main>
      <h1>Registered Users</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> — {user.email}
          </li>
        ))}
      </ul>
    </main>
  );
}
