 const selector = document.getElementById('selectorPokemon');
    const buscador = document.getElementById('buscadorPokemon');
    let todosLosPokemon = [];

     function rellenarSelector (lista){
        selector.innerHTML = '<option disabled selected>-- Selecciona un Pokémon --</option>';
        lista.forEach(pokemon=>{
        const option = document.createElement('option');
        option.value=pokemon.name;
        option.textContent = pokemon.name
        selector.appendChild(option);
    });
 }

   fetch('https://pokeapi.co/api/v2/pokemon?limit=1302')
   .then(res=> res.json())
   .then(data =>{
    todosLosPokemon = data.results;
    rellenarSelector(todosLosPokemon);
   });

   //filtros

   buscador.addEventListener('input',() => {
    const texto = buscador.value.toLowerCase().trim();
    const filtrados = todosLosPokemon.filter(pokemon =>
        pokemon.name.toLowerCase().includes(texto)
);
rellenarSelector(filtrados);
   });


   selector.addEventListener('change',()=>{
    const nombrePokemon = selector.value;
    const nombre = document.getElementById('nombre');
    const titulo = document.getElementById('tituloMovimientos');
    nombre.textContent = `${nombrePokemon}`;
    titulo.textContent= `movimientos de ${nombrePokemon}`;
    buscador.value="";
    selector.selectedIndex = 0; // Resetea el selector al placeholder
    rellenarSelector(todosLosPokemon);//vuelvo a poner en el selector el array de todos los pokemon, porque sino, si habia filtrado, aqui quedaban solo los pokemon filtrados, y si haciendo click queria seleccionar uno que no cumplia el filtro, no me dejaba
  
    

  fetch(`https://pokeapi.co/api/v2/pokemon/${nombrePokemon}`)
            .then(res => res.json())
            .then(data => {

                //IMAGENES

function obtenerRutaSprite(data){
    const id = data.id;
    const generacion = (()=>{
        if (id<=151)return {gen:'generation-i', juego:'red-blue'};
        if (id<=251)return {gen:'generation-ii', juego:'gold'}; // si por ejemplo evaluo el pokemon 200 sale por este return, aunque cumpla la condicion de los siguientes if, ya no evalua mas, proque cumple este return y sale por aqui
        if (id<=386)return {gen:'generation-iii', juego:'ruby-sapphire'};
        if (id<=493)return {gen:'generation-iv', juego:'diamond-pearl'};
        if (id<=649)return {gen:'generation-v', juego:'black-white'};
        if (id<=721)return {gen:'generation-vi', juego:'x-y'};
        if (id<=809)return {gen:'generation-vii', juego:'ultra-sun-ultra-moon'};
        if (id<=1025)return null;
    })();

    if (generacion!=null){
        const sprite = data.sprites.versions?.[generacion.gen]?.[generacion.juego]?.front_default;
        return sprite
    }
}

function obtenerRutaSpriteBack(data){
    const id = data.id;
    const generacion = (()=>{
        if (id<=151)return {gen:'generation-i', juego:'red-blue'};
        if (id<=251)return {gen:'generation-ii', juego:'gold'};
        if (id<=386)return {gen:'generation-iii', juego:'ruby-sapphire'};
        if (id<=493)return {gen:'generation-iv', juego:'diamond-pearl'};
        if (id<=649)return {gen:'generation-v', juego:'black-white'};
        if (id<=1025)return null;
    })();

    if (generacion!=null){
        const sprite = data.sprites.versions?.[generacion.gen]?.[generacion.juego]?.back_default;
        return sprite
    }
}

     const foto = document.getElementById("foto");
     const foto2 = document.getElementById("foto2");
     const foto3 = document.getElementById("foto3");
     foto.src=data.sprites.other['official-artwork'].front_default;
     foto.alt = `Imagen de ${nombrePokemon}`;

     const spriteOriginal = obtenerRutaSprite(data);
     if (spriteOriginal){
        foto2.hidden= false;
        foto2.src=spriteOriginal;
        foto2.alt=`Imagen de ${nombrePokemon}`;

}
     else{
     foto2.setAttribute("hidden","true");
}

const spriteBack = obtenerRutaSpriteBack(data);
if(spriteBack){
    foto3.hidden=false;
    foto3.src=spriteBack;
    foto3.alt=`imagen de ${nombrePokemon}`;
}
else{
    foto3.setAttribute("hidden","true");
}

//MOVIMIENTOS

const lista = document.getElementById('movimientos');
lista.innerHTML = "";

// data.moves es un array, cada elemento tiene la forma:
// { move: { name: 'mega-punch', url: '...' }, version_group_details: [...] }
data.moves.forEach(movimiento => {
    // Creamos un <li> para cada movimiento
    const li = document.createElement('li');
    // Sacamos el nombre del movimiento
    const nombreMovimiento = document.createElement('strong');
    nombreMovimiento.textContent=movimiento.move.name;
    nombreMovimiento.style.cursor = "pointer";
                    
     //crear sublista para metodo y nivel
    const detalles=document.createElement('ul');
    detalles.classList.add('oculto');

    movimiento.version_group_details.forEach(detalle => {
        const metodo = detalle.move_learn_method.name
        const nivel = detalle.level_learned_at;
        const juego = detalle.version_group.name;

        const juegostr=document.createElement('strong');
        juegostr.textContent=juego;

        const metodoli = document.createElement ('li');
        metodoli.textContent="Metodo de aprendizaje:" + " " + metodo + " " + "Nivel de aprendizaje:" +" " + nivel;
        detalles.appendChild(juegostr);
        detalles.appendChild(metodoli); 
        });

                        nombreMovimiento.addEventListener('click',()=>{
                            detalles.classList.toggle('oculto');
                        });
                        li.appendChild(nombreMovimiento);
                        li.appendChild(detalles);
                        lista.appendChild(li);

    });
              
// LOCALIZACION RUTAS
                
const id = data.id;
const contenedor = document.getElementById("localizacion");

fetch(`https://pokeapi.co/api/v2/pokemon/${id}/encounters`)
.then(res=>res.json())
.then(encounters=>{
    contenedor.innerHTML="";
                        
    if (!encounters.length) {
        contenedor.textContent = 'No aparece en estado salvaje';
         return;
        }
                        
    const localizaciones = document.createElement("ul");
    contenedor.appendChild(localizaciones);

    encounters.forEach(enc=>{
        // Nombre de la ruta más legible
        const rutaNombre = enc.location_area.name.replace(/-/g, ' ');
                        
        const lugar = document.createElement("li");
        // Crear el span con el nombre azul
        const nombreRutaSpan = document.createElement("span");
        nombreRutaSpan.textContent = rutaNombre;
        nombreRutaSpan.classList.add("nombre-localizacion"); // le das una clase

        lugar.appendChild(nombreRutaSpan);
        lugar.style.cursor = "pointer";

        //Nivel y formas de encuentro
        const sublista = document.createElement("ul");

        sublista.hidden=false;

        const metodosMap = new Map(); //repite mucho los metodos, porque para cada probabilidad de encuentro pone un metodo de encuentro con unos niveles, los quiero agrupar, asi que vamos a guardar dentro de un map cada uno de los metodos
        //método -> { min_level, max_level }

            enc.version_details.forEach(version=>{
            version.encounter_details.forEach(detalle=>{
                const metodo = detalle.method.name.replace(/-/g,'');
                const min = detalle.min_level;
                const max = detalle.max_level;

                //si ya existe el metodo en el mapa, actualizamos min y max

                if (metodosMap.has(metodo)) {
                    const niveles = metodosMap.get(metodo);
                    metodosMap.set(metodo, {min_level: Math.min(niveles.min_level, min), max_level: Math.max(niveles.max_level, max)});//pongo el metodo que traigo ahora, pero con los niveles voy a comparar los que habia, (los he cogido arriba), con los que traigo, que son min y max
                                        
                    } else {
                    // Si no existe, lo agregamos
                    metodosMap.set(metodo, { min_level: min, max_level: max });
                    }                                
                });
            });
        metodosMap.forEach((niveles,metodo)=>{
                const info = document.createElement("li");
                info.textContent=`Metodo: ${metodo} | Nivel: ${niveles.min_level} - ${niveles.max_level}`;
                sublista.appendChild(info);
                });

            // Sublista para mostrar los OTROS Pokémon de la ruta (inicialmente oculta)
            const sublistaPokemon = document.createElement("ul");
            sublistaPokemon.style.display = "none"; // oculto por defecto
            sublista.appendChild(sublistaPokemon);

            // Evento de clic en la ruta para mostrar los otros Pokémon
            lugar.addEventListener("click", () => {
                if (sublistaPokemon.childElementCount === 0) {//(si todavia no estamos mostrando nada en la sublista, al hacer click cargar los demas pokemon de la ruta)
                    fetch(enc.location_area.url)//venia un parametro url, que es directamente la api en la que hay que consultar para acceder a los datos de esa area, aprovechando que esto dentro de un foreach y que estoy pasando por cada una de las areas, hago la consulta para esta area con su parametro url
                        .then(res => res.json())
                        .then(areaData => {
                            const encontrados = new Map();
                            const nombreActual = data.name;

                            areaData.pokemon_encounters.forEach(pe => {
                                const nombre = pe.pokemon.name;

                                // Excluir al Pokémon actual
                                if (nombre === nombreActual) return;

                                let min = Infinity;
                                let max = -Infinity;

                                pe.version_details.forEach(vd => {
                                    vd.encounter_details.forEach(det => {
                                        min = Math.min(min, det.min_level);
                                        max = Math.max(max, det.max_level);
                                    });
                                });

                                if (!encontrados.has(nombre)) {
                                    encontrados.set(nombre, { min, max });
                                } else {
                                    const niveles = encontrados.get(nombre);//guardo en una variable niveles, toda la info que hay en encontrados (es decir todo el pokemon con su nombre, su min y su max)
                                    encontrados.set(nombre, {
                                        min: Math.min(niveles.min, min),
                                        max: Math.max(niveles.max, max)
                                    });
                                }
                            });

                        // Mostrar otros Pokémon
                        if (encontrados.size === 0) {
                            const li = document.createElement("li");
                            li.textContent = "No hay otros Pokémon en esta ruta.";
                            sublistaPokemon.appendChild(li);
                            } else {
                            const titulo = document.createElement("strong");
                            titulo.textContent="Otros pokemon en esta ruta"
                            sublistaPokemon.appendChild(titulo);

                            encontrados.forEach((niveles, nombre) => {
                                const li = document.createElement("li");
                                li.textContent = `${nombre} (Nivel: ${niveles.min} - ${niveles.max})`;
                                li.style.cursor = "pointer";

                                //Al hacer clic en el nombre de un Pokémon
                                li.addEventListener("click", () => {
                                    // Cambiar el valor del selector
                                    selector.value = nombre;

                                    //al ocurrir un change en el selector, dispara el evento de mostrar un pokemon, cambiando la pantalla al nuevo pokemon seleccionado, porque hemos puesto su nombre en el value del selector
                                    selector.dispatchEvent(new Event("change"));
                                    });

                                sublistaPokemon.appendChild(li);
                                });
                            }
                            sublistaPokemon.style.display = "block";
                        });
                    } else {
                     //y si la lista ya tiene elementos (el if esta muchisimo mas arriba y decia que si la lista no tiene ningun elemento, cargar los pokemon de la ruta y mostrar), pero si ya tiene elementos, es porque la estamos mostrando, con lo que al hacer click, lo que hay que hacer es ocultarla
                     if (sublistaPokemon.style.display === "none") {
                        sublistaPokemon.style.display = "block";
                     } else {
                        sublistaPokemon.style.display = "none";
                    } 
                }
            });

            // Añadir todo al contenedor
            lugar.appendChild(sublista);
            localizaciones.appendChild(lugar);

        });
    })

//EVOLUCIONES
const ratioCaputra= document.getElementById('ratioLista');


fetch(data.species.url)
.then(res=>res.json())
.then(species=>{

    //mostrar el ratio de captura
    ratioCaputra.innerHTML="";
    const captureRate=document.createElement('li');
    captureRate.textContent=`Ratio de captura: ${species.capture_rate}`;
    ratioCaputra.appendChild(captureRate);

  //mostrar la cadena de evolucion
return fetch(species.evolution_chain.url);
})
.then(resp=>resp.json())
.then(evolucion=>{
    const listaEvoluciones=document.getElementById('listaEvoluciones');
    listaEvoluciones.innerHTML='';

    function recorrerCadena(cadena, desde = null) {
      const nombreEvo = cadena.species.name;

        const li = document.createElement("li");

        const spanNombre=document.createElement("span");
          spanNombre.textContent=desde ? `${desde} → ${nombreEvo}` : nombreEvo; // para el primer pokemon por ejemplo charmander, nombre evo sera charmander y desde sera null, por lo que solo se mostrara charmander, para charmeleon, nombre evo sera charmeleon y desde sera charmander, por lo que se mostraran los dos, y asi sucesivamente
          spanNombre.className="nombreEvolucion";
          spanNombre.addEventListener("click", ()=>{
            selector.value=nombreEvo;
            selector.dispatchEvent(new Event("change"));
          });

          li.appendChild(spanNombre);

 // Si hay detalles de evolución (y no es el primer Pokémon, es decir desde no es null)

        if (desde && cadena.evolution_details.length > 0) {
        const detalle = cadena.evolution_details[0];
        const metodo = detalle.trigger.name.replace(/-/g, ' ');
        const nivel = detalle.min_level;
        const item = detalle.item?.name;

        let texto = ` (Método: ${metodo}`;
        if (nivel !== null) texto += `, Nivel: ${nivel}`;
        if (item) texto += `, Objeto: ${item}`;
        texto += ")";

        li.append(" " + texto);
    }

    listaEvoluciones.appendChild(li);

    // Continuar con las siguientes evoluciones
    cadena.evolves_to.forEach(next => {//aqui recoge el nombre de la siguiente evolucion
        recorrerCadena(next, nombreEvo);//*1 aqui ya llamamos a recorrercadena con el nombre de charmeleon y el de charmander, entonces si que muestra los dos nombres, y como desde tiene un valor, recoge los metodos de evolucion y los pone al lado del nombre de charmander y charmeleon, y vuelve a llamar a esto, pero con los nombres de charmeleon y charizard
    });
}

    recorrerCadena(evolucion.chain);// empezamos recorriendo la cadena con el primero pokemons que es lo que devuelve evolucion chain, esto pasa los valores charmander, y null, muestra charmanter solamente y no entra en la parte que evalua la forma de evolucionar, y luego *1
  })
  .catch(error => {
    console.error('Error en la cadena de evolución o species:', error);
  });

  // ESTADISTICAS BASE

const divStatsBase=document.getElementById("divStatsBase");
divStatsBase.innerHTML="<h2>Estadisticas base </h2>";

data.stats.forEach (estadisticas=>{
    const nombre = estadisticas.stat.name;
    const base=estadisticas.base_stat;

    const entrada = document.createElement("div");
    entrada.className="stat-label";
    entrada.textContent= `Estadistica: ${nombre}, Base:${base}`;
    divStatsBase.appendChild(entrada);

    const barra = document.createElement("div");
    barra.className="barra-stat";

    const relleno = document.createElement("div");
    relleno.className="relleno";
    relleno.style.width = `${(base / 255) * 100}%`; // Escala proporcional

    barra.appendChild(relleno);
    divStatsBase.appendChild(barra);
});

})

.catch(error => {
    console.error('Error al obtener los datos:', error);
    });
})