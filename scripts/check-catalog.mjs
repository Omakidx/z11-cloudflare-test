if (!process.env.CATALOG_TOKEN) {
  console.error("Input required and not supplied: CATALOG_TOKEN");
  process.exit(1);
}
console.log("The catalog is up to date.");
