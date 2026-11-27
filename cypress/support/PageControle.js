class ControlePage {
    // Página com elementos e ações da tela de controle

    elementos = {
        usuarioLogado: '#top-user-name',
        menuVisaoGeral: 'button[data-cy="control-button"]',
        menuNovoProduto: '[data-cy="nav-new-product"]',
        menuConsulta:'[data-cy="nav-inventory"]',
        menuDados:'[data-cy="nav-profile"]',
        btnNovoProduto:'[data-cy="dashboard-new-product"]',
        btnSair:'logout-button',
        msgTelaVisaoGeral: '#page-dashboard > .page-head > div > p',

      //  msgTelaConsulta: '#page-inventory > .page-head > div > p',
      //  msgTelaDados: '#page-profile > .page-head > div > p', 
        
    }

    validarUsuarioLogado(usuario) {
        cy.get(this.elementos.usuarioLogado).should('be.visible').should('have.text', usuario)
    }

    clicarMenuVisaoGeral() {
        cy.get(this.elementos.menuVisaoGeral).click();
    }

    clicarMenuNovoProduto() {
        cy.get(this.elementos.menuNovoProduto).click();
    }

    clicarMenuConsulta() {
        cy.get(this.elementos.menuConsulta).click();
    }

    clicarMenuDados() {
        cy.get(this.elementos.menuDados).click();
    }

    clicarBtnNovoProduto() {
        cy.get(this.elementos.btnNovoProduto).click();
    }

    clicarBtnSair() {
        cy.get(this.elementos.btnSair).click();
    }

    validarMensagemTelaVisaoGeral(msg) {
        cy.get(this.elementos.msgTelaVisaoGeral).should('be.visible').should('have.text', msg)
    }

} export default ControlePage;