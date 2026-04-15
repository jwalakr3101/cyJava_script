class HomePage
{

    inputNameText()
    {
      return  cy.get('input[name=\'username\']');
    }
    inputPassword()
    {
        return  cy.get('input[name=\'password\']');
    }
    buttonSubimt()
    {
        return cy.get('.oxd-button');
    }
    
}







export default HomePage;