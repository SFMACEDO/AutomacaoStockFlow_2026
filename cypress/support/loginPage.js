class LoginPage {
    //Página com elementos e ações da tela de login 
    
        elementos = {
            campoEmail:'#login-screen',
            campoSenha: '#login-password',
            botaoEntrar: 'button[data-cy="login-submit"]',
            criarConta: '#go-register',
            nome:'#register-name',
            email:'#register-email',
            perfilAcesso:'register-role',
            senha:'#register-password',
            confirmarSenha:'#register-confirm',
            cadastrarUsuario:'button[data-cy="register-submit"]',           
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

    //validar se o login foi realizado com sucesso
    //validar cadastro realizado com sucesso
    //validar mensagem de erro ao tentar realizar login com usuário e senha inválidos


} export default LoginPage;

