const fs = require("fs");

console.log("Inicializando generador Calculadora Inteligente...");

const structure = [
"public",
"templates",
"data"
];

structure.forEach(folder => {
if (!fs.existsSync(folder)) {
fs.mkdirSync(folder);
console.log("Carpeta creada:", folder);
}
});

const baseTemplate = `
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>{{title}}</title>
<meta name="description" content="{{description}}">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>

<body>

<header>
<h1>{{h1}}</h1>
</header>

<main>

<p>{{content}}</p>

</main>

<footer>

<p>Calculadora Inteligente LATAM</p>

</footer>

</body>
</html>
`;

fs.writeFileSync("templates/base.html", baseTemplate);

console.log("Template creado");

const electricidadDataset = [
{
slug: "caida-tension-cable",
title: "Calculadora caída de tensión en cable",
description: "Calcula la caída de tensión fácilmente.",
h1: "Calculadora caída de tensión en cable",
type: "calculadoras"
},

{
slug: "corriente-trifasica",
title: "Calculadora corriente trifásica",
description: "Calcula corriente trifásica fácilmente.",
h1: "Calculadora corriente trifásica",
type: "calculadoras"
}
];

fs.writeFileSync(
"data/electricidad.json",
JSON.stringify(electricidadDataset, null, 2)
);

fs.writeFileSync("data/solar.json", "[]");
fs.writeFileSync("data/construccion.json", "[]");
fs.writeFileSync("data/finanzas.json", "[]");

console.log("Datasets creados");

const generatorScript = `
const fs = require("fs");

const template = fs.readFileSync("templates/base.html","utf8");

const categorias = ["electricidad","solar","construccion","finanzas"];

categorias.forEach(cat => {

const data = JSON.parse(
fs.readFileSync("data/"+cat+".json")
);

data.forEach(item => {

const folder = "public/"+cat+"/"+item.type+"/";

fs.mkdirSync(folder,{recursive:true});

const html = template
.replace("{{title}}",item.title)
.replace("{{description}}",item.description)
.replace("{{h1}}",item.h1)
.replace("{{content}}","Contenido SEO optimizado LATAM.");

fs.writeFileSync(
folder+item.slug+".html",
html
);

console.log("Página creada:",item.slug);

});

});
`;

fs.writeFileSync("generator.js", generatorScript);

console.log("Generator creado");

console.log("Setup completo");