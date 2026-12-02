/* bootstrapping */
// TODO make a reactive model (application state), pass it as prop to the components used by App
import {createApp} from "vue";

/* Test console Eevee */
import { getEvolutionChain, getEvolutionChainForPokemon } from "./pokemonService.js";

getEvolutionChain(1).then(function logACB(chain) { console.log("Chain 1:", chain); });
getEvolutionChainForPokemon("eevee").then(function logACB(chain) { console.log("Eevee:", chain); });

function App(){ return <div>hello world</div>; };
const app= createApp(App);
app.mount("#root");