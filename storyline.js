import { actualiserMessages } from './gestionMessages.js';
import { addNote, modifierNote } from './gestionNotes.js';
import { initGesture, notification } from './useful.js';
import { ecrans, state } from './data.js';

let step = 0;

export function storyline() {
    const indexMsgPage = ecrans.findIndex(e => e.id === "messages");
    const indexNotePage = ecrans.findIndex(e => e.id === "note");

    let idNico = null;
    let idPageBlanche = null;

    let idPoeme = null;
    let notePoeme = null;

    let convNico = null;
    let lastMsgNico = null;

    setTimeout( () => {
        ecrans[indexMsgPage].messages.push(["Nico IA", 1, `Bienvenue dans cette expérience ! Je suis Nico, votre assistant IA qui vous guidera pendant cette aventure.`, new Date()]);
        actualiserMessages(ecrans[indexMsgPage]);
        idNico = state.dataParing.get("Nico IA")[1];
        convNico = document.getElementById(idNico).querySelector('ul');
        notification("1 new message : \"Nico IA\"", idNico);

        setTimeout( () => {
            ecrans[indexMsgPage].messages.push(["Nico IA", 1, `J'aurais aimé vous accueillir dans de meilleures conditions, mais malheureusement Eliano (le détenteur de ce téléphone), traverse une crise : une maladie très contagieuse et très dangereuse appelée \"Page Blanche\".`, new Date()]);
            actualiserMessages(ecrans[indexMsgPage]);
            notification("2 new messages : \"Nico IA\"", idNico);

            setTimeout( () => {
                ecrans[indexMsgPage].messages.push(["Nico IA", 1, `Et ce virus se répand aussi dans son téléphone... Petit à petit, le téléphone perd de ses fonctionnalités, les applications perdent de leur contenu, puis finissent par se supprimer, jusqu'à ce que le téléphone ne devienne plus qu'une page blanche digitale...`, new Date()]);
                actualiserMessages(ecrans[indexMsgPage]);
                notification("3 new messages : \"Nico IA\"", idNico);

                setTimeout( () => {
                    ecrans[indexMsgPage].messages.push(["Nico IA", 1, `La plupart de la connectivité du téléphone a déja été supprimée, ainsi que plusieurs applications. Celles qui restent se battent pour survivre, mais le virus les atteint au fur et à mesure, créant des bugs et des disparitions de styles dans les applications, entre autres.`, new Date()]);
                    actualiserMessages(ecrans[indexMsgPage]);
                    notification("4 new messages : \"Nico IA\"", idNico);

                    setTimeout( () => {
                        ecrans[indexMsgPage].messages.push(["Nico IA", 1, `Mais attends j'y pense... Tu es là toi ?? Tu pourrais nous aider !! 
Si tu le veux, ta mission est simple : parcours le téléphone et trouve les fragments d'un poème non encore ecrit : cela devrait redonner de l'inspiration à Eliano et détruire ce virus !
Malheureusement, je ne peux pas t'aider plus, je dois aider les applications restantes à se battre contre le virus, et je n'ai pas les droits pour accéder à ces fragments de poème. Mais toi, Etre Humain, tu possèdes ce pouvoir ! Je compte sur toi !!`, new Date()]);
                        actualiserMessages(ecrans[indexMsgPage]);
                        notification("5 new messages : \"Nico IA\"", idNico);

                        setTimeout( () => {
                            ecrans[indexMsgPage].messages.push(["Nico IA", 1, `La seule information à laquelle j'ai accès est qu'un des fragments se trouve dans le bloc-notes... Si tu veux bien nous aider, je t'en serai vraiment reconnaissant ! Sur ce, bonne chance. Je tenterai de t'aider comme je le peux si l'opportunité se présente.`, new Date()]);
                            actualiserMessages(ecrans[indexMsgPage]);
                            notification("6 new messages : \"Nico IA\"", idNico);
                        }, 5000);
                    }, 5000);
                }, 4000);
            }, 4000);
        }, 2000);
    }, 2000);
    
    state.onEntrerConv = (id) => {
        let badge = (id.startsWith("Conv"))
            ? document.getElementById("messagesApp")?.querySelector('.badge')
            : (id.startsWith("Note")) 
                ? document.getElementById("noteApp")?.querySelector('.badge')
                : document.getElementById(`${id}App`)?.querySelector('.badge');
        badge?.classList.add('cache');

        switch (step) {
            case 0:
                if (id === idNico) {
                    step = 1;
                    const newNote = ["Juste Des Mots...", `(C'est ici que se regrouperont les fragments de poèmes trouvés)`, 1];
                    ecrans[indexNotePage].note.push(newNote);
                    addNote(newNote);
                    idPoeme = state.dataParing.get(newNote[0])[1];

                    notePoeme = document.getElementById("note").querySelector('ul').firstChild.querySelector('span');

                    badge = document.getElementById("noteApp")?.querySelector('.badge');
                    badge?.classList.remove('cache');
                }
                break;
            case 1:
                if ( id === idPoeme ) {
                    step = 2;
                    setTimeout ( () => {
                        ecrans[indexMsgPage].messages.push(["Pas Un Virus", 1, `Donc tu as décidé de te mêler de tout ça.
Je te conseille d'abandonner tout de suite, ce téléphone est déjà perdu.
Je me charge personnellement de sa fin.
Pour l'instant, l'IA de ce téléphone pense encore pouvoir me résister. Elle croit avoir affaire à un simple petit virus. Pathétique.
J'ai détruit nombre d'artistes, et nombre de leurs appareils ; ce n'est ni elle, ni toi, qui pourront m'arrêter. Mais vas-y, tente ta chance si tu pense encore pouvoir faire quoique ce soit contre le virus omniprésent et omnipotent que je suis !
Voyons combien de temps tu tiendras encore avant d'abandonner !`, new Date()]);
                        actualiserMessages(ecrans[indexMsgPage]);
                        idPageBlanche = state.dataParing.get("Pas Un Virus")[1];
                        notification("1 new message : \"Pas Un Virus\"", idPageBlanche);
                    }, 5000);
                }
                break;
            case 2:
                if ( id === idPageBlanche ) {
                    step = 3;
                    setTimeout ( () => {
                        ecrans[indexMsgPage].messages.push(["Nico IA", 1, `J'ai vu que tu avais commencer à receuillir les fragments de poèmes, tu as donc décidé de nous aider ! Merci infiniment !
Comme je n'était pas sur que tu nous aides, je ne te l'ai pas dit avant, mais j'ai réussi à sécuriser un premier frament... Je te le donnes, tu as juste à cliquer dessus pour le collecter !
Maintenant, je dois m'en aller : je sens que le virus se rapproche... Bonne chance, et merci de nous aider !`, new Date()]);
                        actualiserMessages(ecrans[indexMsgPage]);
                        notification("1 new message : \"Nico IA\"", idNico);

                        setTimeout ( () => {
                            ecrans[indexMsgPage].messages.push(["Nico IA", 1, `Nouveau Fragment`, new Date()]);
                            actualiserMessages(ecrans[indexMsgPage]);
                            lastMsgNico = convNico.lastElementChild.querySelector('span');
                            lastMsgNico.classList.add('indice');

                            initGesture(lastMsgNico, (gesture) => {
                                if (gesture === 'Tap') {
                                    lastMsgNico.classList.remove("indice");
                                    ecrans[indexMsgPage].messages.pop();
                                    actualiserMessages(ecrans[indexMsgPage]);
                                    modifierNote( idPoeme, `Vas-y j'ai pas d'inspi pour l'instant,
Je veux juste tester ma fonction`, true );

                                    badge = document.getElementById("noteApp")?.querySelector('.badge');
                                    badge?.classList.remove('cache');

                                    notePoeme.classList.add('indice');
                                }
                            });

                            notification("2 new messages : \"Nico IA\"", idNico);
                        }, 6000);
                    }, 7000);
                }
            default:
                break;
        }        
    };
}