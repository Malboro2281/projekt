import './App.css'

const userData = [
{ id: 1, name: "Piotr Orzel", age: 49, status: "offline"},
{ id: 2, name: "Maksim Adamczyk", age: 16, status: "online"},
{ id: 3, name: "Tima Artemenko", age: 33, status: "online"},
{ id: 4, name: "Yurii Kramarenko", age: 67, status: "offline"}

];



function App() {
  

  return (
   <div className="app">
    <h1>Lista uzytkownikow</h1>
    <div className="user-list">
      {userData.map((user) => (
        <div key={user.id} className="user-card">
          <h2>{user.name}</h2>
          <p>Wiek: {user.age}</p>
          <p>Status: {user.status}</p>
        </div>
      ))}
   </div>
  </div>
  )
}

export default App
