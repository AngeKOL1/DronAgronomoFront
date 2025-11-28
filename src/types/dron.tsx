// src/types/dron.ts

export interface Trabajador {
  idUser: number;
  name: string;
  lastName: string;
  email: string;
}

export interface Equipo {
  idEquipo: number;
  name: string;
  description: string;
  img: string;
}

export interface Lectura {
  idLectura: number;
  humedadSuelo: number;
  humedadAire: number;
  phSuelo: number | null;
  temperaturaSuelo: number;
  temperaturaAire: number;
}
