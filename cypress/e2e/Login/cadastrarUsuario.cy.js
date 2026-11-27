import LoginPage from '../../support/PageLogin';
import CadastroUsuarioPage from '../../support/PageCadUsuario';

describe('Realizar cadastro de usuario', () => {
    const loginPage = new LoginPage();
    const cadastroUsuarioPage = new CadastroUsuarioPage();

    beforeEach(() => {
        cy.visit('/');
    });

    // Realizar cadastro de usuario
    it('Deve realizar cadastro de usuario com sucesso', () => {
        loginPage.clicarCriarConta();
        cy.fixture('usuarios').then((dadosUsuario) => {
            const { email, senha, nome, perfil } = dadosUsuario.DadosCadastro;
            cadastroUsuarioPage.preencherFormularioCadastro(email, senha, nome, senha, perfil);
        });
        cadastroUsuarioPage.verificarMensagemSucessoCadastro('Usuário cadastrado com sucesso!');
    });
        
    
    //Voltar para tela de login
    it('Deve voltar para tela de login após cadastro de usuario', () => {
        loginPage.clicarCriarConta();
        cy.fixture('usuarios').then((dadosUsuario) => {
            const { nome, email, perfil, senha } = dadosUsuario.DadosCadastro;
            cadastroUsuarioPage.preencherFormularioCadastro(email, senha, nome, senha, perfil);
        })
        cadastroUsuarioPage.verificarMensagemSucessoCadastro('Usuário cadastrado com sucesso!');
        loginPage.validarMensagemTelaInicial('Bem-vindo de volta')
    });


    //Validar mensagem de campo não preenchido
    it('Deve exibir mensagem de erro ao tentar cadastrar usuario sem preencher todos os campos obrigatórios', () => {
        loginPage.clicarCriarConta();
        cy.fixture('usuarios').then((dadosUsuario) => {
            const { nome, email, perfil, senha } = dadosUsuario.DadosCadastroAdm;
            cadastroUsuarioPage.preencherFormularioCadastro(email, senha, nome, undefined, perfil);
        })
      cadastroUsuarioPage.validarCampoObrigatorioConfSenha('Preencha este campo.');
    });

    // Bug: Campo senha aceita menos de 6 caracteres, mas não exibe mensagem de erro.

});


