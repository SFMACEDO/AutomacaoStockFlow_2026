class LoginPage {
    //Página com elementos e ações da tela de login 
    
        elementos = {
            campoEmail:'#login-email',
            campoSenha: '#login-password',
            botaoEntrar: 'button[data-cy="login-submit"]',
            criarConta: '#go-register',
            nome:'#register-name',
            email:'#register-email',
            perfilAcesso:'register-role',
            senha:'#register-password',
            confirmarSenha:'#register-confirm',
            cadastrarUsuario:'button[data-cy="register-submit"]',          
            telaInicial: '#login-screen > div > h2', 
            msgErroLogin: '#login-error',
       }


    preencherEmail(email) {
        cy.get(this.elementos.campoEmail).type(email);
    }

    preencherSenha(senha) {
        cy.get(this.elementos.campoSenha).type(senha);
    }

    clicarBotaoEntrar() {
        cy.get(this.elementos.botaoEntrar).click();
    }

    clicarCriarConta() {
        cy.get(this.elementos.criarConta).click();
    }

    preencherNome(nome) {
        cy.get(this.elementos.nome).type(nome);
    }

    preencherEmailRegistro(email) {
        cy.get(this.elementos.email).type(email);
    }

    selecionarPerfilAcesso(perfil) {
        cy.get(this.elementos.perfilAcesso).select(perfil);
    }

    preencherSenhaRegistro(senha) {
        cy.get(this.elementos.senha).type(senha);
    }

    confirmarSenhaRegistro(senha) {
        cy.get(this.elementos.confirmarSenha).type(senha);
    }

    clicarCadastrarUsuario() {
        cy.get(this.elementos.cadastrarUsuario).click();
    }

    validarMensagemTelaInicial(msg){
        cy.get(this.elementos.telaInicial).should('be.visible').should('have.text', msg)
    }

    validarMsgErroLogin(msg){
        cy.get(this.elementos.msgErroLogin).should('be.visible').should('have.text', msg)
    }

    validarCampoObrigatorioSenha(msg) {
        cy.get('#login-password').then(($input) => {
            expect($input[0].validationMessage).to.contain(msg);
        });
    }

} export default LoginPage;
