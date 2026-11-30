class ConsultaPage {
    elementos = {
        msgTelaConsulta: '#page-inventory > .page-head > div > p',
        tabelaProdutos: '[data-cy="inventory-table"]'
    }

    validarMensagemTelaConsulta(msg) {
        cy.get(this.elementos.msgTelaConsulta).should('be.visible').should('have.text', msg)
    }
    validarProdutoNaTabela(codigoProduto) {
        cy.get(this.elementos.tabelaProdutos).contains('td', codigoProduto).should('be.visible');
    }
}

export default ConsultaPage;
