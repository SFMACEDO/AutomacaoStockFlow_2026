import pagecontrole from '../../support/PageControle.js';
import pageNewProduct from '../../support/PageNewProduct.js';
import ConsultaPage from '../../support/PageConsulta.js';


describe('Cadastrar Novo Produto', { testIsolation: false }, () => {
    const controlePage = new pagecontrole()
    const novoProdutoPage = new pageNewProduct()
    const consultaPage = new ConsultaPage()

    before(() => {
        cy.criarProduto();
        cy.visit('/', {
            onBeforeLoad: (window) => {
                window.localStorage.clear();
            },
        });
        cy.loginAdm();
    });

    
    // Validar o cadastro de um novo produto no sistema StockFlow
    it('Cadastrar um novo produto com sucesso', () => {
        controlePage.clicarMenuNovoProduto();
        cy.fixture('produtos').then((dadosProdutos) => {
            const produto = dadosProdutos.Produto_1;
            novoProdutoPage.preencherFormularioNovoProduto(produto);
            novoProdutoPage.salvarProduto();
            novoProdutoPage.validarMensagemSucessoProduto('Produto cadastrado com sucesso!');
        });
    });


    // Validar mensagem para cadastro de um produto com código já existente
    it('Cadastrar um produto com código já existente', () => {
        controlePage.clicarMenuNovoProduto();
        cy.fixture('produtos').then((dadosProdutos) => {
            const produto = dadosProdutos.Produto_1;
            novoProdutoPage.preencherFormularioNovoProduto(produto);
            novoProdutoPage.salvarProduto();
            novoProdutoPage.validarMensagemErroProduto('Já existe um produto cadastrado com este SKU.');
        });
    });


    // Validar produto cadastrado na tabela do controle de estoque
    it('Validar produto cadastrado no controle de estoque', () => {
        controlePage.clicarMenuConsulta();
        cy.fixture('produtos').then((dadosProdutos) => {
            const produto = dadosProdutos.Produto_1;
            consultaPage.validarProdutoNaTabela(produto.codigoProduto);
        });
    });

});