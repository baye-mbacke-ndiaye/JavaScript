// masquer le formuler par defaut 
frm = document.querySelector("form");
Liste = document.querySelector("#ListUserIdd");

bntAjouter = document.querySelector("#btnAjouter");
bntModifier = document.querySelector("#btnModifier");

frm.classList.add("hide");






//decrlation des elements
const users = [
    { id: 1, nom: "amy", profil: "admin" },
];

//permet de recuperer tous les utilisateurs
function getAllUsers() {
    users.forEach(element => {
        document.querySelector("tbody").innerHTML += `  
          <tr>
        <th scope="row">${element.id}</th>
        <td>${element.nom}</td>
        <td>${element.profil}</td>
        <td>
          <button class="btnDelete" onclick="deleteUser(${element.id})">
            <i class="fa-solid fa-user-minus"></i>
          </button>
          <button class="btnEdit" onclick="showFrmUpdateUser(${element.id})">
            <i class="fa-solid fa-user-pen"></i>
          </button>
        </td>
      </tr>
        `;

    });

}
getAllUsers();


// permer d'afficher le formulaire d'ajout d'un utilisateur masquer
function showFrmAddUser() {
    frm.classList.remove("hide"); // pour afficher le formulaire
    Liste.classList.add("hide"); // pour masquer la liste des utilisateurs
    // pour masquer le bouton ajouter et afficher le bouton modifier
    bntAjouter.classList.remove("hide");
    bntModifier.classList.add("hide");

};
//permet d'afficher la liste des utilisateurs masquer
function showListeUser() {
    Liste.classList.remove("hide");
    frm.classList.add("hide");
};


// permet d;ajouter un un utilisater
function addUser() {
    // pour empecher le comportement par defaut du formulaire
    event.preventDefault();


    // objet utilisateur vide
    newUser = {
        id: 0, nom: "", profil: ""
    };


    // calcule de l'id
    id = users[users.length - 1].id + 1;

    // recuperation du nom et du profil saisie
    nom = document.getElementById("nom").value;
    profil = document.getElementById("profil").value;

    // verification des champs
    if (nom === "" || profil === "") {
        showMessage("Erreur d'ajout :Tous les champs sont obligatoires");
        return;
    }

    // affectation des valeurs mis en jour newUser
    newUser.id = id;
    newUser.nom = nom;
    newUser.profil = profil;

    // ajout de l'utilisateur dans le tableau users
    const userExist = users.findIndex(user => user.nom === newUser.nom);

    // verification si l'utilisateur n'existe pas deja
    if (userExist != -1) {
        showMessage("Erreur d'ajout :Imposible d'ajouter 2 utilisateurs du même nom");
    }
    else {
        users.push(newUser);
        document.querySelector("tbody").innerHTML = "";
        getAllUsers();
        showMessage(`Utilisateur ${newUser.nom} a été ajouté avec succès`, "success");
        // vider les champs du formulaire
        document.getElementById("nom").value = "";
        document.getElementById("profil").value = "Etudiant";
    }
    // masquer le formulaire et afficher la liste des utilisateurs
    frm.classList.add("hide");
    Liste.classList.remove("hide");
};

function showMessage(message, type = "danger") {
    if (!type || type == "danger") {
        document.getElementById("message").innerHTML = message;
        document.getElementById("message").classList.add("alert", "alert-danger");
    }

    if (type == "success") {
        document.getElementById("message").innerHTML = message;
        document.getElementById("message").classList.add("alert", "alert-success");
    }
};


// permet de supprimer un utilisateur
function deleteUser(idUser) {
    userObject = {};

    stpBoucle = true;
    // permet de recuperer l'utilisateur dans le tabeau

    if (stpBoucle) {
        users.forEach(element => {
            if (element.id === idUser) {
                userObject = element;
                stpBoucle = false;
            }
        });
    }
    //  permet de recuperer l'indexx dans le tabeau
    const positionUser = users.findIndex(user => user.id === userObject.id);

    if (positionUser != 0) {
        users.splice(positionUser, 1);
        document.querySelector("tbody").innerHTML = "";
        getAllUsers();
        document.getElementById("message").innerHTML = userObject.nom + " a été supprimé avec succès";
        document.getElementById("message").classList.add("alert", "alert-success");

    }
    else {
        document.getElementById("message").innerHTML = `imposible de supprimer premieur l'utilisateur dans notre systeme`;
        document.getElementById("message").classList.add("alert", "alert-danger");
    }

};

userAmodifier = {};
// permet de modifier un utilisateur
function showFrmUpdateUser(idUser) {
    frm.classList.remove("hide"); // pour afficher le formulaire
    Liste.classList.add("hide"); // pour masquer la liste des utilisateurs
    bntModifier.classList.remove("hide");
    bntAjouter.classList.add("hide");

    if (stpBoucle) {
        users.forEach(element => {
            if (element.id === idUser) {
                userObject = element;
                userAmodifier = element;
                stpBoucle = false;
            }
        });
    }
    document.getElementById("nom").value = userObject.nom;
    document.getElementById("profil").value = userObject.profil;
    //  permet de recuperer l'indexx dans le tabeau
    const positionUser = users.findIndex(user => user.id === userObject.id);

};
 
// permet de mettre a jour un utilisateur
function updateUser() {
    event.preventDefault();
    // recuperation du nom et du profil saisie
    const positionUser = users.findIndex(user => user.id === userAmodifier.id);
    // mise a jour des valeurs nom et profil
    users[positionUser].nom = document.getElementById("nom").value;
    users[positionUser].profil = document.getElementById("profil").value;

    //mise a jour de l'affichage
    document.querySelector("tbody").innerHTML = "";
    getAllUsers();
    showMessage(`Utilisateur ${users[positionUser].nom} a été modifié avec succès`, "success");
    // vider les champs du formulaire
    document.getElementById("nom").value = "";
    document.getElementById("profil").value = "";

    // masquer le formulaire et afficher la liste des utilisateurs
    frm.classList.add("hide");
    Liste.classList.remove("hide");



};