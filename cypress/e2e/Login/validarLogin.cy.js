
import LoginPage from '../../support/PageLogin';
import ControlePage from '../../support/PageControle';

describe('Tela de login', () => {
    const loginPage = new LoginPage();
    const controlePage = new ControlePage();

    beforeEach(() => {
        cy.visit('/');
    });

    //validar mensagem de sucesso ao realizar login com usuário e senha válidos
    it('Deve realizar login com sucesso', () => {
        cy.fixture('usuarios').then((dadosLogin) => {
            const login = dadosLogin["DadosValidos"]
            loginPage.preencherEmail(login.email)
            loginPage.preencherSenha(login.senha)
            loginPage.clicarBotaoEntrar()
        })
            controlePage.validarUsuarioLogado('Administrador')
    });


    //validar mensagem de erro ao tentar realizar login com usuário e senha inválidos
    it('Deve exibir mensagem de erro para credenciais inválidas', () => {
        cy.fixture('usuarios').then((dadosLogin) => {
            const login = dadosLogin["DadosCadastro"]
            loginPage.preencherEmail(login.email)
            loginPage.preencherSenha(login.senha)
            loginPage.clicarBotaoEntrar()
            loginPage.validarMsgErroLogin('E-mail ou senha inválidos.')
        })
    });


    //validar tela de login com usuário ou senha em branco - Preencha este campo.
    it('Deve exibir mensagem de campo obrigatório para senha', () => {
        cy.fixture('usuarios').then((dadosLogin) => {
            const login = dadosLogin["DadosValidos"];
            loginPage.preencherEmail(login.email);
            loginPage.clicarBotaoEntrar();
            loginPage.validarCampoObrigatorioSenha('Preencha este campo.')
        });
    });


});