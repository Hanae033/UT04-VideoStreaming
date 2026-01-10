export class Coordinate {
  #latitude; #longitude;

  constructor(latitude, longitude) {
    if (latitude == null || longitude == null) {
      throw new Error("Invalid Coordinate");
    }
    this.#latitude = latitude;
    this.#longitude = longitude;
  }

  get latitude() { return this.#latitude; }
  get longitude() { return this.#longitude; }

  toString() {
    return `(${this.#latitude}, ${this.#longitude})`;
  }
}
