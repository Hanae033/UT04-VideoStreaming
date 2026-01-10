export class Category {
  #name; #description;

  constructor(name, description = "") {
    if (!name) throw new Error("Category name required");
    this.#name = name;
    this.#description = description;
  }

  get name() { return this.#name; }
  get description() { return this.#description; }

  toString() { return this.#name; }
}
