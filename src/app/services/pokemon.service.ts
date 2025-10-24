// Importamos las herramientas necesarias de Angular para hacer peticiones HTTP
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Este decorador permite que el servicio se pueda usar en toda la app
@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  // URL base de la API de Pokémon
  private apiUrl = 'https://pokeapi.co/api/v2';

  // Inyectamos HttpClient para hacer las peticiones HTTP
  constructor(private http: HttpClient) { }

  // Método para obtener la lista de todos los pokemones (traemos 151 pokemones de la primera generación)
  getAllPokemon(): Observable<any> {
    // Hacemos una petición GET a la API y retornamos el resultado
    return this.http.get(`${this.apiUrl}/pokemon?limit=151`);
  }

  // Método para obtener los detalles de un pokémon específico por su nombre
  getPokemonDetails(name: string): Observable<any> {
    // Hacemos una petición GET con el nombre del pokémon para traer toda su información
    return this.http.get(`${this.apiUrl}/pokemon/${name}`);
  }
}