export class Resource {
  #duration; #link;

  constructor(duration, link) {
    if (!duration || !link) throw new Error("Invalid Resource");
    this.#duration = duration;
    this.#link = link;
  }

  get duration() { return this.#duration; }
  get link() { return this.#link; }

  toString() {
    return `${this.#link} (${this.#duration} min)`;
  }
}
