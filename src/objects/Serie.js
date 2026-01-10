import { Production } from "./Production.js";

export class Serie extends Production {
  constructor(title, publication, resources = [], locations = [], seasons = 1) {
    super(title, publication);
    this.resources = resources;
    this.locations = locations;
    this.seasons = seasons;
  }
}
