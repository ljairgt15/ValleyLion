import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { TeamCategory } from '../models/player';

interface RawPlayer {
  code: string;
  name: string;
  number?: number;
  position?: string;
  image?: string;
}

@Injectable({
  providedIn: 'root',
})
export class TeamService {
  private readonly defaultPlayerImage = 'assets/players/generic.jpeg';

  private readonly categories: TeamCategory[] = [
    {
      id: 1,
      name: 'OYAMBARILLO',
      players: this.mapPlayers([
        { code: 'LAND-002', name: 'Elian Sebastian Alvarado Llamatumbi' },
        { code: 'LAND-006', name: 'Dylan Johan Sornoza Dominguez' },
        { code: 'LAND-007', name: 'Leonel Sebastian Ullon Loor' },
        { code: 'LAND-013', name: 'Cristopher Benjamin Mangia Paillacho' },
        { code: 'LAND-019', name: 'Gabriel Nicolas Quilca Llamatumbi' },
        { code: 'LAND-025', name: 'James Neymar Riofrio Torres' },
        { code: 'LAND-027', name: 'Thiago Gael Sornoza Dominguez' },
        { code: 'LAND-028', name: 'Matias Ismael Tejada Castro' },
        { code: 'LAND-030', name: 'Dereck Mateo Hidalgo Espin' },
        { code: 'LAND-031', name: 'Jheral Gael Gomez Columba' },
        { code: 'LAND-032', name: 'Esteban Fernando Tipantiza Murillo' },
        { code: 'LAND-034', name: 'Martin Nicolas Iñacasha Gordillo' },
        { code: 'LAND-043', name: 'Jeicob Leoney Chasi Perez' },
        { code: 'LAND-046', name: 'Pedro Javier Cruz Anrango' },
        { code: 'LAND-050', name: 'Michael Fernando Velez Palma' },
        { code: 'LAND-051', name: 'Jadir Enrique Villegas Cuadro' },
        { code: 'LAND-059', name: 'Cristopher Velez Palma' },
        { code: 'LAND-066', name: 'Jaime Vladimir Cachago Tipan' },
        { code: 'LAND-075', name: 'Ian Dario Gomez Paillacho' },
        { code: 'LAND-077', name: 'Danthe Jareth Sornoza Zambrano' },
        { code: 'LAND-078', name: 'Andrew Matias Muñoz Mejia' },
        { code: 'LAND-083', name: 'Sebastian Nicolas Veloz Morales' },
        { code: 'LAND-086', name: 'Sebastian Alejandro Cuichan Losano' },
        { code: 'LAND-087', name: 'Joaquin Eduardo Paillacho Ortiz' },
        { code: 'LAND-089', name: 'Sofia Valentina Collaguazo Irua' },
        { code: 'LAND-090', name: 'Andres Nicolas Rosero Muñoz' },
        { code: 'LAND-093', name: 'Yahir Alejandro Lucero Llamatumbi' },
        { code: 'LAND-094', name: 'Maria Sofia Tejada Castro' },
        { code: 'LAND-095', name: 'Diego Geovanny Camacho Gavilanez' },
        { code: 'LAND-096', name: 'Eduardo Sebastian Gomez Quilumba' },
        { code: 'LAND-097', name: 'Emilia Rafaela Gomez Quilumba' },
        { code: 'LAND-099', name: 'Hevans Daniel Gavilanes Quilumba' },
        { code: 'LAND-100', name: 'Axel Saul Coro Pilco' },
        { code: 'LAND-101', name: 'Dulce Arlen Fernandez Tejada' },
        { code: 'LAND-104', name: 'Sofia Yamileth Yambay Cachago' },
        { code: 'LAND-108', name: 'Eithan Gael Barre Moreira' },
        { code: 'LAND-111', name: 'Cesar Abraham Aucay Silva' },
        { code: 'LAND-115', name: 'Carlos Fernando Pisuña Simbaña' },
        { code: 'LAND-116', name: 'Luis Angel Loor Pincay' },
        { code: 'LAND-118', name: 'Andres Rafael Pilca Campues' },
        { code: 'LAND-123', name: 'Nicolas Emiliano Arevalo Garzon' },
        { code: 'LAND-124', name: 'Mateo Alejandro Sanchez Gordon' },
        { code: 'LAND-125', name: 'Ian Dariel Espinosa Osorio' },
        { code: 'LAND-126', name: 'Antony Matias Casahualpa Quinchimbla' },
        { code: 'LAND-127', name: 'Matias Samir Juma Haro' },
        { code: 'LAND-128', name: 'James Matias Perachimba Sandoval' },
        { code: 'LAND-129', name: 'Coray Javier Mera Coaboy' },
        { code: 'LAND-130', name: 'Marcus Dexael Medina Ortiz' },
      ]),
    },
  ];

  private mapPlayers(rawPlayers: RawPlayer[]): TeamCategory['players'] {
    return rawPlayers.map((player, index) => ({
      id: index + 1,
      name: player.name,
      number: player.number ?? index + 1,
      position: player.position ?? 'Jugador',
      image: player.image ?? this.defaultPlayerImage,
    }));
  }

  getCategories(): Observable<TeamCategory[]> {
    return of(this.categories);
  }

  getCategoryById(id: number): Observable<TeamCategory | undefined> {
    return of(this.categories.find((category) => category.id === id));
  }
}