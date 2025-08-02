Feature: Star Wars API Data Display
  As a user
  I want to browse Star Wars data
  So that I can explore the Star Wars universe

  Background:
    Given the Star Wars API application is running

  Scenario: Display people list
    When I navigate to the people page
    Then I should see a list of Star Wars characters
    And each character should have a name
    And I should see pagination controls

  Scenario: Search for a specific character
    Given I am on the people page
    When I search for "Luke"
    Then I should see search results containing "Luke"
    And the results should be filtered

  Scenario: View character details
    Given I am on the people page
    When I click on a character
    Then I should see the character's detailed information
    And the details should include birth year and gender

  Scenario: Navigate between different data types
    Given I am on the home page
    When I click on "Films" in the navigation
    Then I should see a list of Star Wars films
    When I click on "Planets" in the navigation
    Then I should see a list of Star Wars planets

  Scenario: Handle API errors gracefully
    Given the API is unavailable
    When I try to load any page
    Then I should see an appropriate error message
    And the application should not crash

  Scenario: Cache functionality
    Given I have loaded the people page
    When I navigate away and return to the people page
    Then the data should load faster from cache
    And I should see the same data as before