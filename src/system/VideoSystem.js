import { Person } from "../objects/Person.js";
import { Category } from "../objects/Category.js";
import { Production } from "../objects/Production.js";
import { User } from "../objects/User.js";

let instance = null;

export class VideoSystem {

  #name;
  #users = [];
  #productions = [];
  #categories = [];
  #actors = [];
  #directors = [];

  #categoriesMap = new Map();
  #actorsMap = new Map();
  #directorsMap = new Map();

  constructor(name = "MyVideoSystem") {
    if (instance) return instance;
    if (!name) throw new Error("System name empty");

    this.#name = name;
    instance = this;
  }

  static getInstance() {
    return instance ?? new VideoSystem();
  }

  /* ===== GETTERS ===== */

  get name() { return this.#name; }
  get users() { return this.#users[Symbol.iterator](); }
  get productions() { return this.#productions[Symbol.iterator](); }
  get categories() { return this.#categories[Symbol.iterator](); }
  get actors() { return this.#actors[Symbol.iterator](); }
  get directors() { return this.#directors[Symbol.iterator](); }

  /* ===== ADD / REMOVE ===== */

  addCategory(...categories) {
    for (const cat of categories) {
      if (!(cat instanceof Category)) throw new Error("Invalid Category");
      if (this.#categories.includes(cat)) throw new Error("Category exists");

      this.#categories.push(cat);
      this.#categoriesMap.set(cat, new Set());
    }
    return this.#categories.length;
  }

  removeCategory(category) {
    if (!this.#categories.includes(category)) throw new Error("Category not exists");

    this.#categoriesMap.delete(category);
    this.#categories = this.#categories.filter(c => c !== category);
    return this.#categories.length;
  }

  addUser(...users) {
    for (const user of users) {
      if (!(user instanceof User)) throw new Error("Invalid User");
      if (this.#users.some(u => u.username === user.username)) throw new Error("Username exists");
      if (this.#users.some(u => u.email === user.email)) throw new Error("Email exists");
      this.#users.push(user);
    }
    return this.#users.length;
  }

  removeUser(user) {
    if (!this.#users.includes(user)) throw new Error("User not exists");
    this.#users = this.#users.filter(u => u !== user);
    return this.#users.length;
  }

  addProduction(...productions) {
    for (const prod of productions) {
      if (!(prod instanceof Production)) throw new Error("Invalid Production");
      if (this.#productions.includes(prod)) throw new Error("Production exists");
      this.#productions.push(prod);
    }
    return this.#productions.length;
  }

  removeProduction(prod) {
    if (!this.#productions.includes(prod)) throw new Error("Production not exists");
    this.#productions = this.#productions.filter(p => p !== prod);
    return this.#productions.length;
  }

  addActor(...actors) {
    for (const actor of actors) {
      if (!(actor instanceof Person)) throw new Error("Invalid Actor");
      if (this.#actors.includes(actor)) throw new Error("Actor exists");

      this.#actors.push(actor);
      this.#actorsMap.set(actor, new Map());
    }
    return this.#actors.length;
  }

  addDirector(...directors) {
    for (const director of directors) {
      if (!(director instanceof Person)) throw new Error("Invalid Director");
      if (this.#directors.includes(director)) throw new Error("Director exists");

      this.#directors.push(director);
      this.#directorsMap.set(director, new Set());
    }
    return this.#directors.length;
  }

  /* ===== ASSIGN / DEASSIGN ===== */

  assignCategory(category, ...productions) {
    if (!this.#categories.includes(category)) this.addCategory(category);
    const set = this.#categoriesMap.get(category);

    for (const prod of productions) {
      if (!this.#productions.includes(prod)) this.addProduction(prod);
      set.add(prod);
    }
    return set.size;
  }

  deassignCategory(category, ...productions) {
    const set = this.#categoriesMap.get(category);
    for (const prod of productions) set.delete(prod);
    return set.size;
  }

  assignDirector(director, ...productions) {
    if (!this.#directors.includes(director)) this.addDirector(director);
    const set = this.#directorsMap.get(director);

    for (const prod of productions) {
      if (!this.#productions.includes(prod)) this.addProduction(prod);
      set.add(prod);
    }
    return set.size;
  }

  assignActor(actor, production, role = "Unknown") {
    if (!this.#actors.includes(actor)) this.addActor(actor);
    if (!this.#productions.includes(production)) this.addProduction(production);

    const map = this.#actorsMap.get(actor);
    map.set(production, role);

    return map.size;
  }

  /* ===== GETTERS RELATION ===== */

  getProductionsCategory(category) {
    return this.#categoriesMap.get(category)?.values();
  }

  getProductionsDirector(director) {
    return this.#directorsMap.get(director)?.values();
  }

  getProductionsActor(actor) {
    return this.#actorsMap.get(actor)?.entries();
  }

  getCast(production) {
    let result = [];
    for (const [actor, map] of this.#actorsMap.entries()) {
      if (map.has(production)) {
        result.push({ actor, role: map.get(production) });
      }
    }
    return result[Symbol.iterator]();
  }

  /* ===== FLYWEIGHT ===== */

  createPerson(name, lastname1, born) {
    let p = this.#actors.find(p =>
      p.name === name && p.lastname1 === lastname1 && p.born.getTime() === born.getTime()
    );
    if (!p) p = new Person(name, lastname1, born);
    return p;
  }

  createCategory(name, description) {
    return this.#categories.find(c => c.name === name) ?? new Category(name, description);
  }

  createUser(username, email, password) {
    return this.#users.find(u => u.username === username) ?? new User(username, email, password);
  }

  createProduction(prod) {
    return this.#productions.find(p => p.title === prod.title) ?? prod;
  }

  /* ===== SEARCH ===== */

  findProductions(filter, sort = null) {
    let result = [...this.#productions].filter(filter);
    if (sort) result.sort(sort);
    return result[Symbol.iterator]();
  }

  filterProductionsInCategory(category, filter, sort = null) {
    let result = [...this.#categoriesMap.get(category)].filter(filter);
    if (sort) result.sort(sort);
    return result[Symbol.iterator]();
  }
}
