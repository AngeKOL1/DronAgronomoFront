import axios from "axios";
import { TOKEN } from "./token"; // opcional, solo si más adelante quieres auth

// Configuración de Axios
export const api = axios.create({
  baseURL: "http://localhost:3030",
  headers: {
    "Content-Type": "application/json",
     "Authorization": `Bearer ${TOKEN}` 
  }
});

// Endpoints
export const getZonas = () => api.get("/zonas");
export const getLecturas = (zonaId: number) => api.get(`/zonas/lecturas-dron/${zonaId}`);
export const getTrabajadores = () => api.get("usuarios/trabajadores");
export const crearTarea = (data: any) => api.post("/tareas/crear", data);
export const getEquiposRecomendados = (min: number, max: number) =>
  api.get(`/tipo-equipos/buscar-por-rango-temperatura?min=${min}&max=${max}`);
