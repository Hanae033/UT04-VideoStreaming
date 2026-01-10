export class Production {
  constructor(title, publication, nationality = "", synopsis = "", image = "") {
    if (new.target === Production) {
      throw new Error("Production is abstract");
    }
    if (!title || !(publication instanceof Date)) {
      throw new Error("Invalid Production data");
    }

    this.title = title;
    this.publication = publication;
    this.nationality = nationality;
    this.synopsis = synopsis;
    this.image = image;
  }

  toString() {
    return this.title;
  }
}
