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





  
  /* alternative implementation of DeleteStudent function using the previous state of students
  function DeleteStudent1(id) {
    setStudent((prevStudents) => prevStudents.filter((student) => student.id !== id));
  }
  */


  

  

  /*const [searchTerm, setSearchTerm] = useState("");
  function SearchStudent(event) {
    setSearchTerm(event.target.value);
  }
*/

  

  return (
    <div>
      <Header />

      <Navbar />

      <StudentForm 
      key={etudiantAModifier ? etudiantAModifier.id : "nouvel-etudiant"}
      onAjouterEtudiant={AddStudent}
      etudintAModifier={etudiantAModifier} 
      onmodifierEtudiant={enregistrerModification}
       />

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
