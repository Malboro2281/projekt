import './App.css'
import UserCard from './assets/UserCard';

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
        <UserCard id={user.id} name={user.name} age={user.age} status={user.status}/>
       ))}
   </div>
  </div>
  )
}

export default App
