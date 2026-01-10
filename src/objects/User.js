export class User {
  #username; #email; #password;

  constructor(username, email, password) {
    if (!username || !email || !password) {
      throw new Error("Invalid User");
    }
    this.#username = username;
    this.#email = email;
    this.#password = password;
  }

  get username() { return this.#username; }
  get email() { return this.#email; }

  toString() {
    return `${this.#username} (${this.#email})`;
  }
}
