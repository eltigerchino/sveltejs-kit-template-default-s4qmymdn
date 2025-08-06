import "../chunks/event-state.js";
import "@sveltejs/kit";
import { f } from "../chunks/form.js";
import "../chunks/false.js";
import "../chunks/environment.js";
const example = f(() => {
  return "ok";
});
for (const [name, fn] of Object.entries({ example })) {
  fn.__.id = "1ptltty/" + name;
  fn.__.name = name;
}
export {
  example
};
