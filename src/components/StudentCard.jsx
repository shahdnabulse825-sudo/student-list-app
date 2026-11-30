function StudentCard(props) {
  return (
  <div className="StudentCard">
      <h2>{props.name}</h2>
      <p>Email: {props.email}</p>
      <p>ID: {props.id}</p>
      <p>Major: {props.major}</p>
    </div>
  )
}

export default StudentCard