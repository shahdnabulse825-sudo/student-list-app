import StudentCard from './StudentCard'

function StudentList(props) {
    if (props.students.length === 0) {
  return(
   <p className="NoStudents">
  No students available.
</p>
  )
}
  return (
    <div>
      <h2>Students</h2>

      {props.students.map((student) => (
        <StudentCard
          key={student.id}
          name={student.name}
          email={student.email}
          id={student.id}
          major={student.major}
        onDelete={props.onDelete}
        />
      ))}
    </div>
  )
}

export default StudentList