class CheckboxPage
{
    navigateToCheckbox()
    {
        return cy.get('#dropdown-checkboxes-radiobuttons').invoke('removeAttr',
        'target').click({force:true});
    }

    emailTextField()
    {
        return cy.get('input[type="email"]');
    }
    passwordTextField()
    {
        return cy.get('input[type="password"]');
    }

}

export default CheckboxPage;