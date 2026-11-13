import "./StudentForm.css"
import { useState } from 'react'

function StudentForm({ onAjouterEtudiant }) {
    const [nom, setNom] = useState ("");
    const [prenom, setPrenom] = useState ("");
    const [email, setEmail] = useState("");
    const [telephone, setTelephone] = useState("");
    const [filiere, setFiliere] = useState("");
    const [anneeEtude, setAnneeEtude] = useState("");
    const [groupe, setGroupe] = useState("");
    const [classe, setClasse] = useState("");
    const [ville, setVille] = useState("");
    const [age, setAge] = useState("");
    const [image, setImage] = useState("");


function handleSubmit(e) {
    e. preventDefault (); // preventDefault () prevents the def:
    const nouvelEtudiant = {
    nom: nom,
    prenom: prenom,
    email: email,
    telephone: telephone,
    filiere: filiere,
    anneeEtude: anneeEtude,
    groupe: groupe,
    ville: ville,
    image: image,
} ;
console.log("Nouvel étudiant ajouté :", nouvelEtudiant);
onAjouterEtudiant(nouvelEtudiant);

}

    return (
        <form onSubmit={handleSubmit} className="StudentForm">
            <div>
                <label for="nom">Nom :</label> <br/>
                <input type="text" id="nom" value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Nom" />  <br/>
            </div>
            
            <div>
                <label for="prenom">Prénom :</label> <br/>
                <input type="text" id="prenom" value={prenom} onChange={(e) => setPrenom(e.target.value)} placeholder="Prénom" /> <br/>

            </div>
            
            <div>
                <label for="email">Email :</label> <br/>
                <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" /> <br/>
            </div>

            <div>
                <label for="phone">Phone :</label> <br/>
                <input type="tel" id="phone" value={telephone} onChange={(e) => setTelephone(e.target.value)} placeholder="Phone" /> <br/>
            </div>

            <div>
                <label for="filiere">Filière :</label> <br/>
                <select id="filiere" value={filiere} onChange={(e) => setFiliere(e.target.value)}> <br/>
                    <option value="GLSI">GLSI</option>
                    <option value="LCS">LCS</option>
                    <option value="LCE">LCE</option>
                    <option value="LBC">LBC</option>
                </select>
            </div>

            <div>
                <label for="AnneeEtude">Année d'étude :</label> <br/>
                <select id="AnneeEtude" value={anneeEtude} onChange={(e) => setAnneeEtude(e.target.value)}>
                    <option value="1">1ère année</option>
                    <option value="2">2ème année</option>
                    <option value="3">3ème année</option>
                </select>
            </div>

            <div>
                <label for="grupe">Groupe :</label> <br/>
                <input type="text" id="grupe" value={groupe} onChange={(e) => setGroupe(e.target.value)} placeholder="Groupe" /> <br/>
            </div>

            <div>
                <label for="classe">Classe :</label> <br/>
                <input type="text" id="classe" value={classe} onChange={(e) => setClasse(e.target.value)} placeholder="Classe" /> <br/>
            </div>

            <div>
                <label for="ville">Ville :</label> <br/>
                <input type="text" id="ville" value={ville} onChange={(e) => setVille(e.target.value)} placeholder="Ville" /> <br/>
            </div>

            <div> 
                <label for="age">Âge :</label> <br/>
                <input type="number" id="age" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Âge" /> <br/>
            </div>

            <div>
                <label for="email">Email :</label> <br/>
                <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" /> <br/>
            </div>

            <div>  
                <label for="phone">Phone :</label> <br/>
                <input type="tel" id="phone" value={telephone} onChange={(e) => setTelephone(e.target.value)} placeholder="Phone" /> <br/>
            </div>
            
            <div>
                <label for="filiere">Filière :</label> <br/>
                <select id="filiere" value={filiere} onChange={(e) => setFiliere(e.target.value)}> <br/>
                    <option value="GLSI">GLSI</option>
                    <option value="LCS">LCS</option>
                    <option value="LCE">LCE</option>
                    <option value="LBC">LBC</option>
                </select>  
            </div>
            
            <div>
                <label for="AnneeEtude">Année d'étude :</label> <br/>
                <select id="AnneeEtude" value={anneeEtude} onChange={(e) => setAnneeEtude(e.target.value)}>
                    <option value="1">1ère année</option>
                    <option value="2">2ème année</option>
                    <option value="3">3ème année</option>
                </select>
            </div>
            
            <div>
                <label for="grupe">Groupe :</label> <br/>
                <input type="text" id="grupe" value={groupe} onChange={(e) => setGroupe(e.target.value)} placeholder="Groupe" /> <br/>
            </div>
           
            <div>
                <label for="classe">Classe :</label> <br/>
                <input type="text" id="classe" value={classe} onChange={(e) => setClasse(e.target.value)} placeholder="Classe" /> <br/>
            </div>

            <div>
                <label for="ville">Ville :</label> <br/>
                <input type="text" id="ville" value={ville} onChange={(e) => setVille(e.target.value)} placeholder="Ville" /> <br/>
            </div>
            
            <div>   
                <label htmlFor="image">Image :</label> <br/>
                <input type="file" id="image" value= {image} onChange={(e) => {
                    const fichier = e.target.files[0]; // retrieves the selected image
                    if (fichier) {
                    setImage(URL.createObjectURL(fichier)); // setImage stores in the image
                    } 
                }}
                accept="image/*" /> <br/>
            </div>

            <button type="submit" className="btn-submit">Ajouter</button> <br/>
        </form>
    )

}


export default StudentForm