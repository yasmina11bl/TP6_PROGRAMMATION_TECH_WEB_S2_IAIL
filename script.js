//EXERCICE1

let container = document.getElementById('container');

let nouvelleDiv = document.createElement('div');
nouvelleDiv.style.border = "1px solid black";
nouvelleDiv.style.padding = "20px";
container.appendChild(nouvelleDiv);

let p = document.createElement('p');
p.textContent = "Ceci est un paragraphe";
nouvelleDiv.appendChild(p);

let btnModif = document.getElementById('btn-modifier');
let btnStyle = document.getElementById('btn-style');

btnModif.addEventListener('click', function() {
    p.textContent = "Le texte a été modifié";
});

btnStyle.addEventListener('click', function() {
    p.style.backgroundColor = "lightblue";
    p.style.textAlign = "center";
});

nouvelleDiv.addEventListener('click', function() {
    p.textContent = "Un clic a été détecté";
});

//EXERCICE2

let form = document.getElementById('todo-form');
let input = document.getElementById('task-input');
let taskList = document.getElementById('task-list');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    let taskText = input.value;

    let li = document.createElement('li');
    li.textContent = taskText;

    let btnDone = document.createElement('button');
    btnDone.textContent = "Fait";
    
    let btnDelete = document.createElement('button');
    btnDelete.textContent = "Supprimer";

    li.appendChild(btnDone);
    li.appendChild(btnDelete);
    taskList.appendChild(li);

    input.value = "";

    btnDone.addEventListener('click', function() {
        li.classList.toggle('accomplie');
    });

    btnDelete.addEventListener('click', function() {
        taskList.removeChild(li);
    });
});