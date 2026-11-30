// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

import LoginPage from './PageLogin';
import { faker } from '@faker-js/faker';


// Comando customizado para realizar o login como administrador
Cypress.Commands.add('loginAdm', () => {
    const loginPage = new LoginPage();

    cy.fixture('usuarios').then((dadosLogin) => {
        const login = dadosLogin["DadosValidos"]
        loginPage.preencherEmail(login.email)
        loginPage.preencherSenha(login.senha)
        loginPage.clicarBotaoEntrar()
    });

});


// Comando customizado para criar um produto usando dados gerados pelo Faker
Cypress.Commands.add('criarProduto', () => {
    const produto = {
        nome: faker.commerce.productName(),
        codigo: faker.string.alphanumeric(8).toUpperCase(),
        fornecedor: faker.company.name(),
        categoria: faker.helpers.arrayElement([
            'Informática',
            'Escritório',
            'Eletrônicos',
            'Limpeza',
            'Alimentos',
            'Outros',
        ]),
        quantidade: faker.number.int({ min: 1, max: 50 }),
        estoqueMinimo: faker.number.int({ min: 1, max: 100 }),
        precoUnitario: faker.number.float({ min: 10, max: 1000, fractionDigits: 2 }),
        localizacao: `Corredor ${faker.helpers.arrayElement(['A', 'B', 'C', 'D', 'E', 'F'])}, Prateleira ${faker.number.int({ min: 1, max: 10 })}`,
    };

    cy.writeFile('cypress/fixtures/produtos.json', { Produto_1: produto });
});
