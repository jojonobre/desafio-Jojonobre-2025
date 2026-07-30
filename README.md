<div align="center">

# Abrigo de Animais

### Desafio de lógica utilizando JavaScript com testes automatizados em Jest

<p>
  JavaScript • Lógica de Programação • Testes Unitários • Jest
</p>

<img src="https://skillicons.dev/icons?i=javascript,nodejs,vscode" />

</div>

---

## Sobre o Projeto

O **Abrigo de Animais** é um desafio de programação que simula a adoção de animais por duas pessoas, aplicando diversas regras de negócio para determinar quem pode adotar cada animal ou se ele deverá permanecer no abrigo.

O projeto foi desenvolvido com foco em **lógica de programação**, **orientação a objetos**, validação de dados e implementação de regras complexas utilizando JavaScript.

Além da implementação da solução, foram criados **testes automatizados** para validar os principais cenários do desafio.

---

## Funcionalidades

*  Cadastro de animais com espécie e brinquedos favoritos
*  Validação de brinquedos informados
*  Validação da lista de animais
*  Distribuição dos animais entre duas pessoas
*  Aplicação de regras específicas para gatos
*  Tratamento especial para o animal **Loco**
*  Animais permanecem no abrigo quando nenhuma pessoa atende aos requisitos
*  Retorno organizado em ordem alfabética
*  Tratamento de entradas inválidas

---

## Regras de Negócio

A solução implementa todas as regras propostas pelo desafio, incluindo:

* Apenas brinquedos válidos podem ser utilizados.
* Animais inválidos ou duplicados são rejeitados.
* Cada pessoa pode adotar no máximo **3 animais**.
* Gatos não podem compartilhar brinquedos com outros gatos adotados pela mesma pessoa.
* O animal **Loco** possui uma regra especial para adoção.
* Caso ambas as pessoas possam adotar o mesmo animal, ele permanece no abrigo.
* Caso nenhuma pessoa possa adotá-lo, ele também permanece no abrigo.
* O resultado final é retornado em ordem alfabética.

---

## Tecnologias Utilizadas

<div align="center">
<img src="https://skillicons.dev/icons?i=javascript,nodejs,vscode" />
</div>

### Ferramentas e Conceitos

* JavaScript (ES6+)
* Node.js
* Programação Orientada a Objetos (POO)
* Classes
* Métodos Privados
* Estruturas de Dados (`Set`, Arrays)
* Validação de Dados
* Lógica de Programação
* Jest

---

## Testes Automatizados

O projeto possui testes desenvolvidos com **Jest**, cobrindo cenários como:

* ✅ Animal inválido
* ✅ Distribuição correta entre pessoas
* ✅ Permanência no abrigo
* ✅ Regras de brinquedos
* ✅ Casos de adoção com diferentes combinações
* ✅ Validação das regras do desafio

---

## Estrutura do Projeto

```bash
abrigo-animais/
│
├── src/
│   └── abrigo-animais.js
│
├── tests/
│   └── abrigo-animais.test.js
│
├── package.json
└── README.md
```

---

## Como Executar

### Clone o repositório

```bash
git clone https://github.com/seu-usuario/abrigo-animais.git
```

### Acesse a pasta

```bash
cd abrigo-animais
```

### Instale as dependências

```bash
npm install
```

### Execute os testes

```bash
npm test
```

Ou, caso o projeto utilize Jest diretamente:

```bash
npx jest
```

---

## Preview

<div align="center">

Adicione aqui uma imagem do projeto ou da execução dos testes.

```md
![Preview](./assets/preview.png)
```

</div>

---

## Aprendizados

Durante o desenvolvimento deste desafio foram praticados conceitos importantes, como:

* Resolução de problemas através de lógica de programação
* Programação Orientada a Objetos (POO)
* Estruturação de código limpo e reutilizável
* Validação de entradas
* Manipulação de Arrays e Sets
* Implementação de regras de negócio
* Desenvolvimento de testes unitários com Jest
* Organização de projetos JavaScript

---

## Desenvolvido por

<div align="center">

### Joyce Maria 💜

Estudante de Ciência da Computação • QA Analyst Intern

<a href="https://github.com/jojonobre" target="_blank">
  <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" />
</a>
<a href="https://www.linkedin.com/in/joyce-maria-86250231a/" target="_blank">
  <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" />
</a>

</div>
