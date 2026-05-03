describe('Test', () => {

    const token = "eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiY2hlaGFibSJ9.r6SVIpRkUEsG-wQ3XdhlkNMT_ETzwG7XCvHyFFxFaIg";

// Avant chaque test, on nettoie et réinitialise la base de données
    beforeEach(() => {
        cy.request({
            method: 'POST',
            url: 'https://cawrest.ensimag.fr/bmt/chehabm/clean',
            headers: {"x-access-token":token,"content-type": "application/x-www-form-urlencoded; charset=UTF-8"},
        })
        cy.request({
            method: 'POST',
            url: 'https://cawrest.ensimag.fr/bmt/chehabm/reinit',
            headers: {"x-access-token":token,"content-type": "application/x-www-form-urlencoded; charset=UTF-8"},
        })
    })
// Test pour ajouter un tag
    it('add a new tag', () => {
        cy.visit('Exercice-50.html')
        cy.get("#add div.tag input[type='text']").type('TestTag')
        cy.get("#add div #addTag").click()
        cy.get("#items").should('contain', 'TestTag')
    })
// Test pour modifier le premier tag 
    it('should modify the first tag to JAVASCRIPT!', () => {
        cy.visit('Exercice-50.html')
        cy.get("#items div:first-child").click()
        cy.get("#items div:first-child div input:first-child").click().clear().type('JAVASCRIPT!!!')
        cy.get("#items div:first-child div input[value='Modify name']").click()
        cy.get('#items').should('contain', 'JAVASCRIPT!!!')
    })
// Test pour supprimer un tag
    it('should delete TestTag', () => {
        cy.visit('Exercice-50.html')
        cy.get("#add div.tag input[type='text']").type('TestTag')
        cy.get("#add div #addTag").click()
        cy.get("#items").contains('TestTag').click()
        cy.get("#items div.selected div input[value='Remove tag']").click()
        cy.get('#items').should('not.contain', 'TestTag')
    })
// Test d'ajout d'un tag uniquement via le front-end (mock API)
    it('should add a new tag using front-end only', () => {
        cy.intercept('GET', '/bmt/chehabm/tags', { fixture: 'front-no-back.json' })
        cy.intercept('POST', '/bmt/chehabm/tags', { fixture: 'post-fixture.json' })
        cy.visit('Exercice-50.html')
        cy.get("#add div.tag input[type='text']").type('FrontInterceptBack')
        cy.get("#add div #addTag").click()
    })
 // Test pour ajouter un nouveau bookmark
    it('add a new bookmark', () => {
        cy.visit('Exercice-50.html')
        cy.get('#menu li.bookmarks').click()
        cy.get("#add div.bookmark input[name='name']").type('TestBookmark')
        cy.get("#add div.bookmark input[name='description']").type('TestBookmark Description')
        cy.get("#add div.bookmark input[name='tags']").type('CSS')
        cy.get("#add div.bookmark input[name='link']").type('google.com')
        cy.get("#add div #addBookmark").click()
        cy.get("#items").should('contain', 'TestBookmark')
    })
 // Test pour modifier un bookmark
    it('should modify the first bookmark to BOOKMARCRIPT!', () => {
        cy.visit('Exercice-50.html')
        cy.get('#menu li.bookmarks').click()
        cy.get("#items div.item.bookmark h2").contains("jQuery").click()
        cy.get("#items div.item.bookmark.selected div.modification input[name='name']").click().clear().type('BOOKMARCRIPT!')
        cy.get("#items div.item.bookmark.selected div.modification input[name='description']").click().clear().type('BOOKMARCRIPT DESCCC!!!')
        cy.get("#items div.item.bookmark.selected div.modification input[name='link']").click().clear().type('BOOKMARCRIPT.com!!!')
        cy.get("#items div.item.bookmark.selected div.modification input[name='tags']").click().clear().type('CSS')
        cy.get("#items div.item.bookmark.selected div.modification input[value='Modify Bookmark']").click()
        cy.get('#items').should('contain', 'BOOKMARCRIPT')
    })
//Test pour supprimer un bookmark
    it('should delete TestBookmark', () => {
        cy.visit('Exercice-50.html')
        cy.get('#menu li.bookmarks').click()
        cy.get('#menu li.bookmarks').click()
        cy.get("#add div.bookmark input[name='name']").type('TestBookmark')
        cy.get("#add div.bookmark input[name='description']").type('TestBookmark Description')
        cy.get("#add div.bookmark input[name='tags']").type('CSS')
        cy.get("#add div.bookmark input[name='link']").type('google.com')
        cy.get("#add div #addBookmark").click()
        cy.get("#items").should('contain', 'TestBookmark')
        cy.get("#items").contains('TestBookmark').click()
        cy.get("#items div.item.bookmark.selected div.modification input[value='Remove Bookmark']").click()
        cy.get('#items').should('not.contain', 'TestBookmark')
    })
 // Test d'ajout d'un bookmark uniquement via le front-end (mock API)
    it('should add a new bookmark using front-end only', () => {
        cy.intercept('GET', '/bmt/chehabm/bookmarks', { fixture: 'bookmark-get.json' })
        cy.intercept('POST', '/bmt/chehabm/bookmarks', { fixture: 'bookmark-post.json' })
        cy.visit('Exercice-50.html')
        cy.get('#menu li.bookmarks').click()
        cy.get("#add div.bookmark input[name='name']").type('TestBookmark')
        cy.get("#add div.bookmark input[name='description']").type('TestBookmark Description')
        cy.get("#add div.bookmark input[name='tags']").type('CSS')
        cy.get("#add div.bookmark input[name='link']").type('google.com')
        cy.get("#add div #addBookmark").click()

    })

})