import { actualiserMessages } from './gestionMessages.js';
import { addNote } from './gestionNotes.js';
import { notification } from './useful.js';
import { ecrans, state } from './data.js';

let step = 0;

export function storyline() {
    const indexMsgPage = ecrans.findIndex(e => e.id === "messages");
    const indexNotePage = ecrans.findIndex(e => e.id === "note");

    let idNico = null;
    let idPageBlanche = null;
    let idPoeme = null;

    setTimeout( () => {
        ecrans[indexMsgPage].messages.push(["Nico IA", 1, `Bienvenue dans cette expérience ! Je suis Nico, votre assistant IA qui vous guidera pendant cette aventure.`, new Date()]);
        actualiserMessages(ecrans[indexMsgPage]);
        idNico = state.dataParing.get("Nico IA")[1];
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
                            notification("5 new messages : \"Nico IA\"", idNico);
                        }, 5000);
                    }, 5000);
                }, 4000);
            }, 4000);
        }, 2000);
    }, 2000);
    
    state.onEntrerConv = (id) => {
        if ( id === idNico && step === 0) {
            step = 1;
            const newNote = ["Juste Des Mots...", ``, 1];
            ecrans[indexNotePage].note.push(newNote);
            addNote(newNote);
            idPoeme = state.dataParing.get(newNote[0])[1];
        }
        else if ( id === idPoeme && step == 1 ) {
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
            }, 2000);
        }
        else return;
        
    };
}