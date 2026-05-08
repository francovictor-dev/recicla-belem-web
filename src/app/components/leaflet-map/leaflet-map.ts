import { Component, OnInit } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-leaflet-map',
  imports: [],
  templateUrl: './leaflet-map.html',
  styleUrl: './leaflet-map.scss',
})
export class LeafletMap implements OnInit {
  private map!: L.Map;
  private centroid: L.LatLngExpression = [-3.7319, -38.5267]; // Coordenadas de Belém

  initMap() {
    this.map = L.map('map', {
      center: this.centroid,
      zoom: 12,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      minZoom: 3,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(this.map);
  }

  constructor() {}

  ngOnInit(): void {
    this.initMap();
  }

  // ngAfterViewInit(): void {
  //   setTimeout(() => {
  //     this.initMap();
  //   }, 0);
  // }
}
