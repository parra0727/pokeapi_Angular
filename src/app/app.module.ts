// Importamos los módulos necesarios de Angular
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
// Importamos HttpClientModule para hacer peticiones HTTP
import { HttpClientModule } from '@angular/common/http';

// Importamos los componentes de nuestra aplicación
import { AppComponent } from './app.component';
import { PokemonListComponent } from './components/pokemon-list/pokemon-list.component';

// Importamos el servicio de Pokémon
import { PokemonService } from './services/pokemon.service';

// Decorador que configura el módulo principal de la aplicación
@NgModule({
  // Declaramos todos los componentes que vamos a usar
  declarations: [
    AppComponent, // Componente principal
    PokemonListComponent // Componente de la lista de pokemones
  ],
  // Importamos los módulos que necesitamos
  imports: [
    BrowserModule, // Módulo necesario para aplicaciones web
    HttpClientModule // Módulo para hacer peticiones HTTP a la API
  ],
  // Registramos los servicios que vamos a usar
  providers: [
    PokemonService // Servicio para consumir la API de Pokémon
  ],
  // Definimos el componente principal que se carga al iniciar
  bootstrap: [AppComponent]
})
export class AppModule { }