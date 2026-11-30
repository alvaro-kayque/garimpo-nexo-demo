const { processar } = require('./processar.cjs');
const produtos = require('./produtos.json');

console.log(JSON.stringify(processar(produtos), null, 2));
