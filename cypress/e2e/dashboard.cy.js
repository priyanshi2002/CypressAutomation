describe('OrangeHRM Employee Management - End to End Automation', () => {

  const employee = {
    firstName: 'Priy',
    middleName: 'NA',
    lastName: 'Jaiswal',
    employeeId: 'PJ9'
  }

  // ======================================================
  // LOGIN BEFORE EVERY TEST
  // ======================================================

  beforeEach(() => {

    cy.visit(
      'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    )

    cy.get('input[name="username"]')
      .should('be.visible')
      .type('Admin')

    cy.get('input[name="password"]')
      .should('be.visible')
      .type('admin123')

    cy.get('button[type="submit"]')
      .should('be.enabled')
      .click()

    cy.url()
      .should('include', '/dashboard/index')

    cy.contains('h6', 'Dashboard')
      .should('be.visible')

  })


  // ======================================================
  // TC01 - CREATE EMPLOYEE
  // ======================================================

  it('TC01 - Create New Employee', () => {

    cy.contains('span', 'PIM')
      .click()

    cy.url()
      .should('include', '/pim')

    cy.contains('Add Employee')
      .should('be.visible')
      .click()

    cy.get('input[name="firstName"]')
      .should('be.visible')
      .type(employee.firstName)

    cy.get('input[name="middleName"]')
      .type(employee.middleName)

    cy.get('input[name="lastName"]')
      .type(employee.lastName)

    cy.contains('label', 'Employee Id')
      .closest('.oxd-input-group')
      .find('input')
      .should('be.visible')
      .clear()
      .type(employee.employeeId)

    cy.get('button[type="submit"]')
      .click()

    cy.contains('Successfully Saved')
      .should('be.visible')

    cy.get('input[name="firstName"]')
      .should('have.value', employee.firstName)

    cy.get('input[name="lastName"]')
      .should('have.value', employee.lastName)

  })


  // ======================================================
  // TC02 - SEARCH EMPLOYEE
  // ======================================================

  it('TC02 - Search Employee By Name', () => {

     cy.contains('span', 'PIM')
    .click()

  // Enter employee name
  cy.get('input[placeholder="Type for hints..."]')
    .first()
    .type(employee.firstName)

  // Select employee suggestion
  cy.get('.oxd-autocomplete-option', { timeout: 10000 })
    .should('be.visible')
    .first()
    .click()

  // Click Search
  cy.contains('button', 'Search')
    .click()

  // Verify search result row
  cy.get('.oxd-table-body .oxd-table-row')
    .should('be.visible')
    .within(() => {

      cy.contains(employee.firstName)
        .should('be.visible')

      cy.contains(employee.lastName)
        .should('be.visible')

    })

  })


  // ======================================================
  // TC03 - VERIFY EMPLOYEE TABLE
  // ======================================================

  it('TC03 - Verify Employee Table Data', () => {

    cy.contains('span', 'PIM')
      .click()

    cy.get('.oxd-table')
      .should('be.visible')

    cy.get('.oxd-table-body .oxd-table-row')
      .should('have.length.greaterThan', 0)

    cy.get('.oxd-table-body .oxd-table-row')
      .each(($row) => {

        cy.wrap($row)
          .find('.oxd-table-cell')
          .should('have.length.greaterThan', 0)

      })

  })


  // ======================================================
  // TC04 - DYNAMIC TABLE VALIDATION
  // ======================================================

  it('TC04 - Validate Dynamic Employee Table', () => {

    cy.contains('span', 'PIM')
      .click()

    cy.get('.oxd-table')
      .should('be.visible')

    cy.get('.oxd-table-body .oxd-table-row')
      .should('have.length.greaterThan', 0)

    cy.get('.oxd-table-body .oxd-table-row')
      .each(($row) => {

        expect($row.find('.oxd-table-cell').length)
          .to.be.greaterThan(0)

      })

  })


  // ======================================================
  // TC05 - PAGINATION
  // ======================================================

  it('TC05 - Verify Pagination', () => {

    cy.contains('span', 'PIM')
      .click()

    cy.contains(/^1$/)
      .should('be.visible')

    cy.contains(/^2$/)
      .should('be.visible')

    cy.contains(/^3$/)
      .should('be.visible')

    cy.get('button')
      .filter(':has(svg)')
      .last()
      .should('be.visible')

  })


  // ======================================================
  // TC06 - ITEMS PER PAGE
  // ======================================================

  it('TC06 - Verify Items Per Page', () => {

    cy.contains('span', 'PIM')
      .click()

    cy.get('.oxd-table-body .oxd-table-row')
      .then(($rows) => {

        const rowsDisplayed = $rows.length

        expect(rowsDisplayed)
          .to.be.greaterThan(0)

        expect(rowsDisplayed)
          .to.be.lessThan(51)

      })

  })


  // ======================================================
  // TC07 - SELECT EMPLOYEE USING CHECKBOX
  // ======================================================

  it('TC07 - Select Employee Using Checkbox', () => {

    cy.contains('span', 'PIM')
      .click()

    cy.get('.oxd-table-body .oxd-table-row')
      .first()
      .find('.oxd-checkbox-wrapper')
      .click({ force: true })

    cy.get('.oxd-table-body .oxd-table-row')
      .first()
      .find('.oxd-checkbox-input')
      .should('have.class', 'oxd-checkbox-input--active')

  })


  // ======================================================
  // TC08 - SELECT ALL EMPLOYEES
  // ======================================================

  it('TC08 - Select All Employees', () => {

    cy.contains('span', 'PIM')
      .click()

    cy.get('.oxd-table-header')
      .scrollIntoView()

    cy.get('.oxd-table-header input[type="checkbox"]')
      .check({ force: true })

    cy.get('.oxd-table-body input[type="checkbox"]')
      .each(($checkbox) => {

        cy.wrap($checkbox)
          .should('be.checked')

      })

  })


  // ======================================================
  // TC09 - UPDATE EMPLOYEE
  // ======================================================

  it('TC09 - Update Employee Details', () => {

    cy.contains('span', 'PIM')
      .click()

    cy.get('input[placeholder="Type for hints..."]')
      .first()
      .should('be.visible')
      .type(employee.firstName)

    cy.get('.oxd-autocomplete-option', { timeout: 10000 })
      .should('be.visible')
      .first()
      .click()

    cy.contains('button', 'Search')
      .click()

    cy.get('.oxd-table-body .oxd-table-row')
      .should('have.length.greaterThan', 0)

    cy.get('.oxd-table-body .oxd-table-row')
      .first()
      .find('button')
      .first()
      .click()

    cy.url()
      .should('include', '/pim/viewPersonalDetails')

    cy.get('input[name="firstName"]')
      .should('be.visible')
      .clear()
      .type('UpdatedCypress')

    cy.contains('button', 'Save')
      .should('be.visible')
      .click()

    cy.contains('Successfully Updated', { timeout: 10000 })
      .should('be.visible')

    cy.get('input[name="firstName"]')
      .should('have.value', 'UpdatedCypress')

  })


  // ======================================================
  // TC10 - NEGATIVE TEST
  // ======================================================

  it('TC10 - Verify Mandatory Field Validation', () => {

    cy.contains('span', 'PIM')
      .click()

    cy.contains('Add Employee')
      .click()

    cy.get('button[type="submit"]')
      .click()

    cy.contains('Required')
      .should('be.visible')

  })


  // ======================================================
  // TC11 - RESET SEARCH
  // ======================================================

  it('TC11 - Verify Reset Functionality', () => {

    cy.contains('span', 'PIM')
      .click()

    cy.get('input[placeholder="Type for hints..."]')
      .first()
      .type('Cypress')

    cy.get('input[placeholder="Type for hints..."]')
      .first()
      .clear()

    cy.get('input[placeholder="Type for hints..."]')
      .first()
      .should('have.value', '')

  })


  // ======================================================
  // TC12 - SORTING
  // ======================================================

  it('TC12 - Verify Employee Table Sorting', () => {

    cy.contains('span', 'PIM')
      .click()

    cy.get('.oxd-table-header')
      .contains('First (& Middle) Name')
      .click()

    cy.get('.oxd-table')
      .should('be.visible')

  })


  // ======================================================
  // TC13 - DELETE EMPLOYEE
  // ======================================================

  it('TC13 - Delete Employee', () => {

    cy.contains('span', 'PIM')
      .click()

    cy.get('input[placeholder="Type for hints..."]')
      .first()
      .type('UpdatedCypress')

    cy.get('.oxd-autocomplete-option', { timeout: 10000 })
      .should('be.visible')
      .first()
      .click()

    cy.contains('Search')
      .click()

    cy.get('.oxd-table-body .oxd-table-row')
      .should('have.length.greaterThan', 0)

    cy.get('.oxd-table-body .oxd-table-row')
      .first()
      .find('button')
      .last()
      .click()

    cy.contains('Are you Sure?')
      .should('be.visible')

    cy.contains('Yes, Delete')
      .should('be.visible')
      .click()

    cy.contains('Successfully Deleted')
      .should('be.visible')

  })


  // ======================================================
  // TC14 - CANCEL DELETE
  // ======================================================

  it('TC14 - Cancel Delete Employee', () => {

    cy.contains('span', 'PIM')
      .click()

    cy.get('input[placeholder="Type for hints..."]')
      .first()
      .type('UpdatedCypress')

    cy.get('.oxd-autocomplete-option', { timeout: 10000 })
      .should('be.visible')
      .first()
      .click()

    cy.contains('Search')
      .click()

    cy.get('.oxd-table-body .oxd-table-row')
      .should('have.length.greaterThan', 0)

    cy.get('.oxd-table-body .oxd-table-row')
      .first()
      .find('button')
      .last()
      .click()

    cy.contains('Are you Sure?')
      .should('be.visible')

    cy.contains('No, Cancel')
      .should('be.visible')
      .click()

    cy.contains('Are you Sure?')
      .should('not.exist')

    cy.get('.oxd-table-body .oxd-table-row')
      .should('have.length.greaterThan', 0)

  })

})