# Garimpo Nexo Demo

Demonstração de um fluxo de automação para organizar resultados de pesquisas de produtos. Um catálogo fictício simula a entrada de uma integração com marketplace. O fluxo valida os registros, elimina duplicidades e retorna um JSON pronto para a etapa de exportação.

A demonstração funciona offline. O catálogo vem de um arquivo local e o resultado é exibido no terminal ou no n8n. Nenhuma conta, chave de API ou planilha externa é necessária.

## Rodar com Node.js

Com o Node.js 22 ou superior, abra o terminal na pasta do projeto e execute:

```sh
node demo.cjs
```

O resultado esperado é **6 registros recebidos, 3 aceitos e 3 descartados**. Um descarte é por ID duplicado e dois são por dados inválidos. O JSON inclui os produtos aceitos e o motivo de cada descarte.

## Rodar no n8n

Em uma instância do n8n, abra um novo fluxo e escolha **Import from File** no menu do editor. Selecione `workflow-n8n.json`, clique em **Execute workflow** e abra a saída do nó **Validar e deduplicar**. O fluxo roda manualmente e usa os mesmos exemplos da versão de terminal.

## Regras de validação

- O ID, o título e a categoria precisam conter texto. Espaços no início e no fim são removidos.
- O preço é representado por um inteiro positivo em centavos de real.
- O ID é convertido para maiúsculas. Quando dois registros válidos têm o mesmo ID, o primeiro é mantido.
- Cada descarte inclui a posição do registro na lista, começando em 1.

Para experimentar outros casos, altere `produtos.json` e rode `node demo.cjs` novamente. Para atualizar também o fluxo do n8n, execute `node gerar-workflow.cjs` e reimporte o JSON gerado.
