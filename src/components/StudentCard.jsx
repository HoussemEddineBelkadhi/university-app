import './StudentCard.css'
import { useState } from 'react'


function StudentCard(props) {
  const ville = props.ville || "ville non spécifiée";
  const groupe = props.grupe || "groupe non spécifié";
  const classe = props.classe || "classe non spécifiée";

  const [coordonneesVisibles, setcoordonneesVisibles] = useState(false);
  function basculerInformations () {
    setcoordonneesVisibles (! coordonneesVisibles);
  }

  return (

    <div>
      <h1>Fiche Etudiant</h1>
      <img src={props.image} />

      <p>Nom: {props.nom}</p>

      <p>Prénom: {props.prenom}</p>

      <p>Âge: {props.age}</p>

      {coordonneesVisibles && (
        <>
          <p>Email: {props.email}</p>

          <p>Phone: {props.phone}</p>
        </>
      )}

      

      <p>Filière: {props.filiere}</p>

      <p>Année d'étude: {props.AnneeEtude}</p>

      <p>Classe: {classe}</p>

      <p>Groupe: {groupe}</p>

      <p>Ville: {ville}</p>
      <a href="mailto:houssemeddinebelkadhi256@gmail.com">      <button> contacter </button> </a>

      <button onClick={basculerInformations}> 
        {coordonneesVisibles
        ? "Masquer les cordonnes"
        : "Afficher les cordonnes" }
      </button>
      <button onClick={() => props.supprimer(props.id)}>Supprimer</button>
      <button onClick={() => props.modifyStudent(props.nom,props.prenom,props.age,props.email,props.phone,props.filiere,props.AnneeEtude,props.classe,props.groupe,props.ville)}> Update</button>
    </div>
  );
}

export default StudentCard
