import { VideoSystem } from "./src/system/VideoSystem.js";
import { Person } from "./src/objects/Person.js";
import { Category } from "./src/objects/Category.js";
import { Movie } from "./src/objects/Movie.js";

function testVideoSystem() {

  const vs = VideoSystem.getInstance();

  const accion = new Category("Acción", "Explosiones");
  const drama = new Category("Drama");

  const actor1 = new Person("Tom", "Hanks", new Date(1956,6,9));
  const actor2 = new Person("Natalie", "Portman", new Date(1981,5,9));
  const director = new Person("Steven", "Spielberg", new Date(1946,11,18));

  const movie1 = new Movie("Salvar al soldado Ryan", new Date(1998,1,1));
  const movie2 = new Movie("El profesional", new Date(1994,1,1));

  vs.addCategory(accion, drama);
  vs.addActor(actor1, actor2);
  vs.addDirector(director);
  vs.addProduction(movie1, movie2);

  vs.assignCategory(accion, movie1, movie2);
  vs.assignDirector(director, movie1);
  vs.assignActor(actor1, movie1, "Capitán Miller");
  vs.assignActor(actor2, movie2, "Mathilda");

  console.log("🎬 Producciones Acción:");
  for (const p of vs.getProductionsCategory(accion)) console.log(p.title);

  console.log("🎭 Reparto Ryan:");
  for (const c of vs.getCast(movie1)) console.log(c.actor.toString(), "-", c.role);

  console.log("🔍 Búsqueda por año > 1995:");
  for (const p of vs.findProductions(p => p.publication.getFullYear() > 1995))
    console.log(p.title);
}

testVideoSystem();
