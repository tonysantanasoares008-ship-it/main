/// <reference types="cypress" />
describe('Abertura de conta Nubank', () => {

  beforeEach(() => {
    cy.visit('https://nubank.com.br/')
  })

  it('Validar com credenciais validas', () => {

    cy.get('[aria-label="Quero ser Nubank"]').click()
    cy.get('.chakra-stack > :nth-child(1) > .chakra-input__group > [name="cpf"]').type('745.823.240-45')
    cy.get('[name="name"]').type('Junior Silva' )
    cy.get('[name="phone"]').type('77991963659' )
    cy.get('[name="email"]').type('junior.silva@example.com' )
    cy.get('[name="emailConfirmation"]').type('junior.silva@example.com')
    cy.get('.chakra-checkbox__label > .chakra-text > :nth-child(1)').click()
    cy.get('.css-tz7fsy > .chakra-button').click()
  })

})