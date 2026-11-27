class CadastroUsuarioPage {

    elementos = {
        email: '#register-email',
        senha: '#register-password',
        nome: '#register-name',
        confSenha: '#register-confirm',
        perfil: '#register-role',
        btnCadastrar: '[data-cy="register-submit"]',
        msgSucessoCadastro: '#toast',
        msgErroCadastro: '#register-feedback'  //msg erro = Já existe um usuário cadastrado com este e-mail.

    }

    preencherFormularioCadastro(email, senha, nome, confSenha, perfil) {
        cy.get(this.elementos.nome).type(nome)
        cy.get(this.elementos.email).type(email)
        cy.get(this.elementos.perfil).select(perfil)
        cy.get(this.elementos.senha).type(senha)
        if (confSenha !== undefined) {
            cy.get(this.elementos.confSenha).type(confSenha)
        }
        cy.get(this.elementos.btnCadastrar).click()
    }

    verificarMensagemSucessoCadastro(mensagemEsperada) {
        cy.get(this.elementos.msgSucessoCadastro).should('contain.text', mensagemEsperada)
    }

    validarCampoObrigatorioConfSenha(msg) {
        cy.get('#register-confirm').then(($input) => {
            expect($input[0].validationMessage).to.contain(msg);
        });
    }


} export default CadastroUsuarioPage