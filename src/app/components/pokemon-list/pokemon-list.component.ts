// Importamos las herramientas necesarias de Angular
import { Component, OnInit } from '@angular/core';
// Importamos nuestro servicio de pokémon
import { PokemonService } from '../../services/pokemon.service';

// Decorador que define este componente
@Component({
  selector: 'app-pokemon-list', // Nombre del componente en el HTML
  templateUrl: './pokemon-list.component.html', // Archivo HTML del componente
  styleUrls: ['./pokemon-list.component.scss'] // Archivo de estilos SCSS
})
export class PokemonListComponent implements OnInit {
  // Array para guardar la lista de todos los pokemones
  pokemonList: any[] = [];
  // Variable para guardar los detalles del pokémon seleccionado
  selectedPokemon: any = null;
  // Variable para mostrar un mensaje de carga mientras se obtienen los datos
  loading: boolean = true;

  // Inyectamos el servicio de pokémon en el constructor
  constructor(private pokemonService: PokemonService) { }

  // Este método se ejecuta cuando el componente se inicializa
  ngOnInit(): void {
    // Llamamos al método que carga todos los pokemones
    this.loadPokemon();
  }

  // Método para cargar todos los pokemones desde la API
  loadPokemon(): void {
    // Llamamos al servicio para obtener la lista de pokemones
    this.pokemonService.getAllPokemon().subscribe({
      // Si la petición es exitosa, ejecutamos esta función
      next: (data) => {
        // Guardamos los pokemones en nuestro array
        this.pokemonList = data.results;
        // Quitamos el mensaje de carga
        this.loading = false;
      },
      // Si hay un error, lo mostramos en la consola
      error: (error) => {
        console.error('Error al cargar pokemones:', error);
        this.loading = false;
      }
    });
  }

  // Método que se ejecuta cuando el usuario hace clic en un pokémon
  onSelectPokemon(pokemonName: string): void {
    // Mostramos el mensaje de carga mientras se obtienen los detalles
    this.loading = true;
    // Llamamos al servicio para obtener todos los detalles del pokémon seleccionado
    this.pokemonService.getPokemonDetails(pokemonName).subscribe({
      // Si la petición es exitosa, guardamos los detalles
      next: (data) => {
        // Guardamos toda la información del pokémon seleccionado
        this.selectedPokemon = data;
        // Quitamos el mensaje de carga
        this.loading = false;
        // Mostramos los datos en la consola para verificar
        console.log('Detalles del pokémon:', data);
      },
      // Si hay un error, lo mostramos en la consola
      error: (error) => {
        console.error('Error al cargar detalles:', error);
        this.loading = false;
      }
    });
  }

  // Método para cerrar el contenedor de detalles
  closeDetails(): void {
    // Limpiamos la variable para ocultar el contenedor
    this.selectedPokemon = null;
  }
}