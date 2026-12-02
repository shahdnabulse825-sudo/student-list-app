import { useState } from 'react'
import Header from './components/Header'
import StudentCard from './components/StudentCard'
import StudentList from './components/StudentList'
import './App.css'

function App() {
 const [students, setStudents] = useState([
  {
    id: 1,
    name: "Ahmad Ali",
    email: "ahmad@gmail.com",
    major: "Computer Science"
  },
  {
    id: 2,
    name: "Sara Mohammed",
    email: "sara@gmail.com",
    major: "Software Engineering"
  },
  {
    id: 3,
    name: "Omar Khaled",
    email: "omar@gmail.com",
    major: "Information Technology"
  },
  {
    id: 4,
    name: "Lina Samir",
    email: "lina@gmail.com",
    major: "Computer Science"
  },
  {
    id: 5,
    name: "Noor Ahmed",
    email: "noor@gmail.com",
    major: "Cybersecurity"
  }
])
const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [major, setMajor] = useState('')
function handleSubmit(e) {
 e.preventDefault()
  const newStudent = {
id: students.length + 1,
name: name,
email: email,
major: major
}
  setStudents([...students, newStudent])
setName('')
setEmail('')
setMajor('')
}
function handleDelete(id) {
  setStudents(students.filter((student) => student.id !== id))
}

 return (
  <div>
    <Header />

<form onSubmit={handleSubmit}>
        <label>Student Name:
        </label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label>Email:</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <label>Major:</label>
      <input
        type="text"
        value={major}
        onChange={(e) => setMajor(e.target.value)}
      />
      <button type="submit">
        Add Student
        </button>
    </form>

    <StudentList
  students={students}
  onDelete={handleDelete}
/>
  </div>
)
}

export default App