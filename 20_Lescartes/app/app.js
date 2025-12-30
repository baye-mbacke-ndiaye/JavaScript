// recuperation des elements du DOM

var Li_Modif_Supp = document.querySelector("#Li-Modif-Supp");
var messageError = document.querySelector("#messageError");
var btnModiffier = document.querySelector("#btnModiffier");

// cacher les elements au demarrage

Li_Modif_Supp.classList.add("hide");
messageError.classList.add("hide");

var tabItemSelected = [];

const notes = new Map([
    ["Anniversaire", "20/05/2024"],

]);

function getAllNotes() {
    document.getElementById("listeNotes").innerHTML = "";
    notes.forEach((contenu, titre) => { // valeur et cle
        document.getElementById("listeNotes").innerHTML += `  
          <li onchange="getItemSelected('${titre}')" class="list-group-item">
            <input class="form-check-input me-1" type="checkbox" value="" id="${titre}">
            <b>
                <label class="form-check-label" for="${titre}">${titre}</label> <br>
            </b>

            <div style="float: left;">
                <label style="margin-left: 25px;" class="form-check-label" for="${titre}">${contenu}</label>
            </div>

            <div style="float: right;">
                <i class="fas fa-edit" onclick="EditNote()"></i>
                <i class="fas fa-trash-alt" onclick="deleteNote()"></i>
            </div>

        </li>`;
    });
}
getAllNotes();


// permet d'ajouter une note
addNote = () => {
    var titre = document.getElementById("titre").value;
    var contenu = document.getElementById("contenu").value;

    if (titre == "" || contenu == "") {
        showMessage("Veuillez remplir tous les champs");
        return;

    }



    notes.set(titre, contenu);
    getAllNotes();
    showMessage("Note ajoutée avec succès ✅", "success");

    // vider formulaire
    document.getElementById("titre").value = "";
    document.getElementById("contenu").value = "";
}


function EditNote() {

}

function deleteNote() {

}

/**
    * Récupère l'élément sélectionné dans la liste (notes selectionnnées dans un tableau)
    * ============================================
 */
function getItemSelected(cle) {
    if (event.target.checked) { // si on a cochee
        if (!tabItemSelected.includes(cle)) {
            tabItemSelected.push(cle);
        }
    }
    else {
        if (tabItemSelected.includes(cle)) {
            var position = tabItemSelected.indexOf(cle);
            if (position != -1) {
                tabItemSelected.splice(position, 1);
            }
        }

    }

    if (tabItemSelected.length != 0) {
        Li_Modif_Supp.classList.remove("hide");

    }
    else {
        Li_Modif_Supp.classList.add("hide");
    }

    if (tabItemSelected.length > 1) {
        btnModiffier.classList.add("hide");
    }
    else{
        btnModiffier.classList.remove("hide");

    }
}



// alert // ou message d'erreur
function showMessage(message, type = "danger") {

    messageError.innerText = message;
    messageError.classList.remove("hide");
    if (type == "danger") {
        messageError.classList.add("alert", "alert-danger");
    }
    else {
        messageError.classList.add("alert", "alert-success");
    }

}
