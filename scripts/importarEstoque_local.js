// Import CSV into local JSON (no Firebase required)
// Run: node scripts/importarEstoque_local.js
import fs from 'fs'
import csv from 'csv-parser'
const file = './data/estoque.csv'
if(!fs.existsSync(file)){ console.error('data/estoque.csv não encontrado'); process.exit(1) }
const items=[]
fs.createReadStream(file).pipe(csv()).on('data', (row)=>items.push(row)).on('end', ()=>{
  console.log('Itens lidos:', items.length)
  fs.writeFileSync('./data/estoque.json', JSON.stringify(items, null, 2))
  console.log('Arquivo data/estoque.json gerado. Agora abra a aplicação e ela usará os dados locais.')
})
