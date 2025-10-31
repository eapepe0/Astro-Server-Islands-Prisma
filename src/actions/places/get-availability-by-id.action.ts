import { defineAction } from "astro:actions";
import { z } from 'astro:schema';


/**
* Obtenemos los espacios disponibles por el id
* @param id el cual es un string
* @returns  Devuelve un objeto:
* {
*   id : "1" ,
*   isAvailable : true | false,
*   spotsAvailable : numero entre 1 y 10
*   message : "Hay 2 espacios disponibles" | "1 espacio disponible"           
* }  
* @example
*    const { data , error } = await Astro.callAction(actions.getAvailabilityById, { id : Astro.params.id });
*/

// siempre exportamos y definimos la accion
export const getAvailabilityById = defineAction({
    // el esquema de datos que vamos a recibir
    accept : 'json',
    input : z.string(),// si no se cumple este esquema lanzara un error
    // función que maneja la acción. Recibe los datos validados como argumento.
    handler: async (placeId) => {
        await new Promise((resolve) => setTimeout(resolve, 3000)); // creamos una promesa que tarde 3 seg en resolverse

        const isAvailable = Math.random() > 0.5 // random entre true o false
        const spotsAvailable = Math.floor(Math.random() * 10 ) + 1 // random entre 1 y 10

        let message = 'No hay espacios disponibles'; 
        if(isAvailable){
            message = spotsAvailable > 1 ? `${spotsAvailable} espacios disponibles` : `1 espacio disponible`;
        }
        console.log(isAvailable)
        console.log(spotsAvailable)

        return {
            id : placeId,
            isAvailable : isAvailable,
            spotsAvailable : spotsAvailable,
            message : message
        };// retorna esto
    },
});