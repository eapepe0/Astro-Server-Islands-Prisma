import { defineAction } from "astro:actions";
import { z } from 'astro:schema';
import { prisma } from "../../db";

/**
* Accion que devuelve un Place por el id
* @param Un numero que sera un integro y positivo
* @returns  Devuelve un place : 
*   {
*    id: 4,
*    title: 'El Café Peculiar',
*    description: 'Una cafetería vibrante decorada con muebles desiguales y obras de arte excéntricas.',
*    avg_rating: 3.1,
*    image: 'cafe.webp'
*  }
* @return En caso de error devuelve null
* @example
*    const {data : places , error} = await Astro.callAction(actions.getPlacesById,{id : Number(Astro.params.id)});
*/

// siempre exportamos y definimos la accion
export const getPlaceById = defineAction({
    // el esquema de datos que vamos a recibir
    accept : 'json',
    input : z.object({ id: z.number().int().positive() }),// si no se cumple este esquema lanzara un error
    // función que maneja la acción. Recibe los datos validados como argumento.
    handler: async ({id}) => {
            const place = await prisma.place.findUnique({ where: { id } }); 
            return place ?? null;
        }
    },
);