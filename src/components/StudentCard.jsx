function StudentCard(props) {
  return (
  <div className="StudentCard">
      <h2>{props.name}</h2>
      <p>Email: {props.email}</p>
      <p>ID: {props.id}</p>
      <p>Major: {props.major}</p>
      <button onClick={() => props.onDelete(props.id)}>
  Delete
</button>
    </div>
  )
}

export default StudentCard
