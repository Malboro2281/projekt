function UserCard( {id, name, age, status}) {
    return (
        <div key={id} className="user-card">
          <h2>{name}</h2>
          <p>Wiek: {age}</p>
          <p>Status: {status}</p>
        </div>
    )
}

export default UserCard