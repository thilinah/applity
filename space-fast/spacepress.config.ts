import { defineConfig } from "spacepress";

export default defineConfig({
  name: "applity",
  // Import the records under content/ into the database on the first request of a build.
  seed: true,
});
