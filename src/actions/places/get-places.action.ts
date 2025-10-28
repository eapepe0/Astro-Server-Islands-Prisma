import { defineAction } from "astro:actions";
import { prisma } from "../../db";


// siempre exportamos y definimos la accion
export const getPlaces = defineAction({
    // el esquema de datos que vamos a recibir
    accept : 'json',
    // función que maneja la acción. Recibe los datos validados como argumento.
    handler: async () => {
    try {
        const places = await prisma.place.findMany(); // busca en la base de datos todos los registros de Place
        return places;// retorna esto   
    } catch (error) {
        console.log(error);
        throw new Error ('Error getting places' );
    }
    },
});

