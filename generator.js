const fs=require("fs")

const pages=require("./data/pages.json")

const template=fs.readFileSync("./templates/calculator.html","utf8")

const hubTemplate=fs.readFileSync("./templates/hub.html","utf8")

let clusters={}

pages.forEach(page=>{

if(!clusters[page.cluster]){

clusters[page.cluster]=[]

}

clusters[page.cluster].push(page)

})


pages.forEach(page=>{

let html=template

.replaceAll("{{title}}",page.title)

.replaceAll("{{description}}",page.description)

.replaceAll("{{h1}}",page.h1)

.replaceAll("{{keyword}}",page.keyword)

.replaceAll("{{cluster}}",page.cluster)

.replaceAll("{{slug}}",page.slug)


if(!fs.existsSync(page.cluster)){

fs.mkdirSync(page.cluster)

}


fs.writeFileSync(

`${page.cluster}/${page.slug}.html`,
html

)

})


Object.keys(clusters).forEach(cluster=>{

let links=""

clusters[cluster].forEach(page=>{

links+=`<li><a href="/${cluster}/${page.slug}.html">${page.h1}</a></li>`

})


let hubHTML=hubTemplate

.replaceAll("{{cluster}}",cluster)

.replaceAll("{{links}}",links)


fs.writeFileSync(

`${cluster}/index.html`,
hubHTML

)

})


console.log("Páginas generadas correctamente 🚀")