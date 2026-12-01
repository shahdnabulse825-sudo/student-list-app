import StudentCard from './StudentCard'

function StudentList(props) {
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
        />
      ))}
    </div>
  )
}

export default StudentList