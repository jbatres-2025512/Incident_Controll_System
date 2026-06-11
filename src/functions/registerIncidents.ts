import type { incident } from "../interface/incident.js";
import type { priority } from "../types/priority.js";
import type { incidentState } from "../types/incidentState.js";
import { Interface } from 'readline/promises';

export const incidents: incident[] = [];
let nextId = 1;

export async function registerIncident(rl: Interface): Promise<void> {

    const reported_By = await rl.question("Ingrese su nombre: ");
    const title       = await rl.question("Titulo del incidente: ");
    const description = await rl.question("Descripcion: ");
    const priority    = await rl.question("Prioridad (High / Medium / Low): ") as priority;
    const state       = await rl.question("Estado (Open / In Progress / Done): ") as incidentState;

    const newIncident: incident = {
        id: nextId++,
        reported_By,
        title,
        description,
        priority,
        state,
        creation: new Date()
    };

    incidents.push(newIncident);
    console.log(`Incidente #${newIncident.id} registrado exitosamente`);
}