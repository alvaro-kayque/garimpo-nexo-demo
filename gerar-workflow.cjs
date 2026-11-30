const { writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { processar } = require('./processar.cjs');
const produtos = require('./produtos.json');

const inicio = 'Início manual';
const entrada = 'Carregar produtos fictícios';
const saida = 'Validar e deduplicar';
const codeNode = (id, name, x, jsCode) => ({
  id, name, type: 'n8n-nodes-base.code', typeVersion: 2,
  position: [x, 0],
  parameters: { mode: 'runOnceForAllItems', language: 'javaScript', jsCode },
});
const conectar = (node) => ({ main: [[{ node, type: 'main', index: 0 }]] });

const workflow = {
  name: 'Garimpo Nexo Demo',
  active: false,
  settings: { executionOrder: 'v1' },
  nodes: [
    {
      id: '101b968b-d81b-4df2-a8cc-b625851325a0', name: inicio,
      type: 'n8n-nodes-base.manualTrigger', typeVersion: 1,
      position: [0, 0], parameters: {},
    },
    codeNode('321a1059-713e-4089-bd21-c6e24f27dbb7', entrada, 240,
      `const produtos = ${JSON.stringify(produtos, null, 2)};\nreturn [{ json: { produtos } }];`),
    codeNode('75ef86c4-ccc6-4401-8152-a09e71cd0cc3', saida, 480,
      `${processar.toString()}\nreturn [{ json: processar($input.first().json.produtos) }];`),
  ],
  connections: { [inicio]: conectar(entrada), [entrada]: conectar(saida) },
};

writeFileSync(join(__dirname, 'workflow-n8n.json'), JSON.stringify(workflow, null, 2) + '\n');
