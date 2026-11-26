describe('Tela de login', () => {
    beforeEach(() => {
      //  cy.visit('stockflow_controle_estoque.html');
        cy.visit('/');
    });

    it('Deve realizar login com sucesso', () => {
        cy.get('#login-email').type('admin@stockflow.com');
        cy.get('#login-password').type('123456');
       // cy.get('#login-button').click();
    })

    //validar tela de login
    // validar tela de login com usuário e senha inválidos
    // validar tela de login com usuário e senha válidos
    //validar mensagem de erro ao tentar realizar login com usuário e senha inválidos
    //validar mensagem de sucesso ao realizar login com usuário e senha válidos
    

});