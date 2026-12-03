import { useState } from "react";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";
import { initialStudents } from "../data/student";

function Students() {
  const [students, setStudents] = useState(initialStudents);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  function DeleteStudent(id) {
    const updatedStudents = students.filter((student) => student.id !== id);
    setStudents(updatedStudents);
  }

  function AddStudent(nouvelEtudiant) {
  const etudiantAvecId = {
    ...nouvelEtudiant,
    id: Date.now(),
    };
    setStudents((anciensEtudiants) => [...anciensEtudiants, etudiantAvecId]);

  }

  function enregistrerModification (etudiantModifie) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.map( (etudiant) =>
        etudiant.id === etudiantAModifier.id
          ? {...etudiantModifie, id: etudiant. id } // on conserve l id de
          : etudiant,
      ),
    );  
    setEtudiantAModifier (null);
  }

  function ModifyStudent(student) {
    setEtudiantAModifier(student);
    console.log("student to modify:", student);
  }



}
export default Students;