import StudentCard from './components/StudentCard'
import Header from './components/Header.jsx'
import kali from './assets/kali-linux.png'
import debian from './assets/debian.png'
import archlinux from './assets/arch-linux.png'
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import './App.css'
import { useState } from 'react'
import StudentForm from './components/StudentForm.jsx'







function App() {

  const [students,setStudent] = useState([ 
  {
  id: 1,
  nom: "Belkadhi",
  prenom: "Houssem Eddine",
  age: 20,
  email: "houssemeddinebelkadhi256@gmail.com",
  phone: "94 727 471",
  filiere: "computer science",
  AnneeEtude: 2,
  grupe: "G1",
  classe: "A",
  ville: "mahdia",
  image: archlinux
} ,
{
  id: 2,
  nom: "ben slima",
  prenom: "hamma",
  age: 23,
  email: "hamma_ben_slima@gmail.com",
  phone: "99 999 999",
  filiere: "computer engineering",
  AnneeEtude: "master 2",
  image: debian
} ,
{
  id: 3,
  nom: "abd elkafi",
  prenom: "ahmed",
  age: 20,
  email: "ahmed_abd_elkafi@gmail.com",
  filiere: "buisness computing",
  AnneeEtude: 2,
  image: kali
}
] 
)


  function DeleteStudent(id) {
    const updatedStudents = students.filter((student) => student.id !== id);
    setStudent(updatedStudents);
  }
  /* alternative implementation of DeleteStudent function using the previous state of students
  function DeleteStudent1(id) {
    setStudent((prevStudents) => prevStudents.filter((student) => student.id !== id));
  }
  */

  function ModifyStudent(id) {
    const NewName = prompt("Enter the new name for the student:") ;if
    (NewName.trim !== "") {
    setStudent((prevStudents) =>
      prevStudents.map((student) =>
        student.id === id ? { ...student, nom: NewName } : student
      )
    );
  }
}
  const [searchTerm, setSearchTerm] = useState("");
  function SearchStudent(event) {
    setSearchTerm(event.target.value);
  }

  function AddStudent(nouvelEtudiant) {
  const etudiantAvecId = {
    ...nouvelEtudiant,
    id: Date.now(),
    };
setStudent((anciensEtudiants) => [...anciensEtudiants, etudiantAvecId]);

  }
  return (
    <div>
      <Header />
      <Navbar />
      <StudentForm onAjouterEtudiant={AddStudent} />
      <div className='action'>
        <button onClick={AddStudent}>+ ajouter un etudiant  </button>
      </div>
      <div className="container">
      {students.map((student) => ( 
        <StudentCard
         image={student.image}
         nom={student.nom}
         prenom={student.prenom}
         age={student.age}
         email={student.email}
         key={student.email}
         phone={student.phone}
         filiere={student.filiere}
         AnneeEtude={student.AnneeEtude}
         grupe={student.grupe}
         classe={student.classe}
         ville={student.ville}
         id={student.id}
         supprimer = {DeleteStudent}
         modifyStudent = {ModifyStudent}
        />
      ))}</div>
      <Footer />
    </div>
  )
}

export default App
