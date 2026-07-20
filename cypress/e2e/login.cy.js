describe('Login Page UI', () => {

  beforeEach(() => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  })

  it('Verify all login page elements', () => {

    cy.url().should('include', 'auth/login')
    cy.title().should('contain', 'OrangeHRM')

    cy.get('img[alt="company-branding"]')
      .should('be.visible')

    cy.get('input[name="username"]')
      .should('be.visible')
      .and('have.attr', 'placeholder', 'Username')

    cy.get('input[name="password"]')
      .should('be.visible')
      .and('have.attr', 'placeholder', 'Password')

    cy.get('button[type="submit"]')
      .should('be.visible')
      .and('contain', 'Login')
      .and('be.enabled')

    cy.contains('Forgot your password?')
      .should('be.visible')

    cy.get('button[type="submit"]')
      .should('be.visible')
      .and('be.enabled')

    cy.get('input[name="username"]')
      .should('exist')
      .and('be.visible')

    cy.get('input[name="password"]')
      .should('exist')
      .and('be.visible')

    cy.get('button[type="submit"]').click({ force: true });

    //cy.url().should('include', '/dashboard/index');
   // cy.contains('h6', 'Dashboard').should('be.visible');
  })

  it('Invalid Password', () => {


    cy.get('input[name="username"]').type('Admin')

    cy.get('input[name="password"]').type('wrong123')

    cy.get('button[type="submit"]').click()

    cy.contains('Invalid credentials')
      .should('be.visible')

  })

  it('Invalid Password', () => {


    cy.get('input[name="username"]').type('Admin')

    cy.get('input[name="password"]').type('wrong123')

    cy.get('button[type="submit"]').click()

    cy.contains('Invalid credentials')
      .should('be.visible')

  })
  it('Both credentials invalid', () => {



    cy.get('input[name="username"]').type('abc')

    cy.get('input[name="password"]').type('xyz')

    cy.get('button[type="submit"]').click()

    cy.contains('Invalid credentials')
      .should('be.visible')

  })
  it('Blank Username', () => {


    cy.get('input[name="password"]')
      .type('admin123')

    cy.get('button[type="submit"]').click()

    cy.get('.oxd-input-group')
      .first()
      .should('contain', 'Required')

  })

  it('Blank Password', () => {

    cy.get('input[name="username"]')
      .type('Admin')

    cy.get('button[type="submit"]').click()

    cy.get('.oxd-input-group')
      .eq(1)
      .should('contain', 'Required')

  })


  it('Both fields blank', () => {

    cy.get('button[type="submit"]').click()

    cy.contains('Required')
      .should('have.length', 1)

  })

  it('Forgot Password Navigation', () => {

    cy.contains('Forgot your password?')
      .click()

    cy.url()
      .should('include', 'requestPasswordResetCode')

    cy.contains('Reset Password')
      .should('be.visible')

  
  })
  
  it('Login with valid credentials', () => {

    cy.url().should('include', 'auth/login')

    cy.get('input[name="username"]')
      .should('be.visible')
      .type('Admin')

    cy.get('input[name="password"]')
      .should('be.visible')
      .type('admin123')

    cy.get('button[type="submit"]')
      .should('be.visible')
      .click()

    // Dashboard verify
    cy.url().should('include', '/dashboard/index')
    cy.contains('h6', 'Dashboard').should('be.visible')
     cy.contains('My Info').click()

    cy.url().should('include', '/pim/viewPersonalDetails')
    cy.contains('Time at Work').should('be.visible')
    cy.contains('My Actions').should('be.visible')
    cy.contains('Quick Launch').should('be.visible')
    cy.contains('Buzz Latest Posts').should('be.visible')
  })

  it('Open Admin Module', () => {

    cy.contains('span','Admin').click()

    cy.url().should('include','/admin/viewSystemUsers')

    cy.contains('h6','Admin')
      .should('be.visible')

})

  it('Open PIM Module', () => {

    cy.contains('span','PIM').click()

    cy.url().should('include','/pim')

    cy.contains('h6','PIM')
      .should('be.visible')

})

it('Open Leave Module', () => {

    cy.contains('span','Leave').click()

    cy.url().should('include','/leave')

})

it('Open Time Module', () => {

    cy.contains('span','Time').click()

    cy.url().should('include','/time')

})

it('Open Recruitment Module', () => {

    cy.contains('span','Recruitment').click()

    cy.url().should('include','/recruitment')

})

it('Open My Info', () => {

    cy.contains('span','My Info').click()

    cy.url().should('include','viewPersonalDetails')

    cy.contains('Personal Details')
      .should('be.visible')

})

it('Open Directory', () => {

    cy.contains('span','Directory').click()

    cy.url().should('include','/directory')

})

it('Open Performance', () => {

    cy.contains('span','Performance').click()

    cy.url().should('include','/performance')

})



it('Logout', () => {

    cy.get('.oxd-userdropdown-tab').click()

    cy.contains('Logout').click()

    cy.url().should('include','auth/login')

})


})