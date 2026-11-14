// App.jsx
import UserCard from './UserCard';

const users = [
  { id: 1, name: "Engr-Shafie", email: "shafie@gmailcom" },
  { id: 2, name: "Engr-Ali", email: "ali@gmail.com" },
  { id: 3, name: "Engr-Abdirahmaan", email: "abdirahman@gmail.com" }
];

const App = () => {
  return (
    <div>
      {users.map(user => (
        <UserCard key={user.id} name={user.name} email={user.email} />
      ))}
    </div>
  );
};

export default App;