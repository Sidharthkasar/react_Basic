
function UserList() {
  const users = ["Sid", "Rahul", "Amit"];
    
  return (
    <>
    <ol>
      {users.map((user, index) => (
        <li key={index}>{user}</li>
      ))}
    </ol>
    </>
  );
}

export default UserList;