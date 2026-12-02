import { afficher, initGesture } from './useful.js';
import { ecrans, state } from './data.js';

export function actualiserNote (notes) {
    const listeNotes = notes.note;
    const telephone = document.getElementById("telephone");
    const blocNote = document.getElementById(notes.id).querySelector('ul');

    for (let note of listeNotes) {
        const n = document.createElement("li");
        n.className = "note";

        const title = document.createElement("span");
        title.textContent = note[0];
        if (note[2] ) title.className = 'indice';
        n.appendChild(title);

        state.lastNoteId++;
        const idNote = "Note" + state.lastNoteId.toString();
        
        const section = document.createElement("section");
        ecrans.push({
            titre : note[0],
            noNavigation: true,
            id : idNote,
            background : "black",
            titleColor : "white",
            ignore : true,
        });
        section.id = idNote;
        section.className = 'cache ecran noselect ouverture';
        
        const h1 = document.createElement("h1");
        h1.textContent = note[0];
        h1.style.color = "gray";
        section.appendChild(h1);

        const text = document.createElement("p");
        text.textContent = note[1];
        text.className = "poeme";
        section.appendChild(text);

        const navBar = document.getElementById("navBar");
        if (navBar)  telephone.insertBefore(section, navBar);
        else telephone.appendChild(section);
        
        initGesture(n, (gesture) => {
            if (gesture === 'Tap') {afficher(idNote);}
        });
        
        state.dataParing.set(note[0], [n, idNote]);
        
        blocNote.appendChild(n);
    }
}

export function addNote (note) {
    const telephone = document.getElementById("telephone");
    const blocNote = document.getElementById("note").querySelector('ul');

    const n = document.createElement("li");
    n.className = "note";

    const title = document.createElement("span");
    title.textContent = note[0];
    if (note[2] ) title.className = 'indice';
    n.appendChild(title);

    state.lastNoteId++;
    const idNote = "Note" + state.lastNoteId.toString();
    
    const section = document.createElement("section");
    ecrans.push({
        titre : note[0],
        noNavigation: true,
        id : idNote,
        background : "black",
        titleColor : "white",
        ignore : true,
    });
    section.id = idNote;
    section.className = 'cache ecran noselect ouverture';
    
    const h1 = document.createElement("h1");
    h1.textContent = note[0];
    h1.style.color = "gray";
    section.appendChild(h1);

    const text = document.createElement("p");
    text.textContent = note[1];
    text.className = "poeme";
    section.appendChild(text);

    const navBar = document.getElementById("navBar");
    if (navBar)  telephone.insertBefore(section, navBar);
    else telephone.appendChild(section);
    
    initGesture(n, (gesture) => {
        if (gesture === 'Tap') {afficher(idNote); title.classList.remove('indice');}
    });
    state.dataParing.set(note[0], [n, idNote]);
    
    blocNote.prepend(n);
}

export function modifierNote(note, poeme, replace = false) {
    const n = document.getElementById(note);
    let text = n.querySelector('p');

    if ( replace ) text.textContent = poeme;
    else text.insertAdjacentText("beforeend", poeme);
}