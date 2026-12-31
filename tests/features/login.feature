@login
Feature: To validate Login functionality

Background:
 Given To user launch chrome browser 

@smoke @sanity
Scenario: To validate with valid username and valid password


When To user enter valid username and password
Then To user click login button
And To user click a product 

@regression
Scenario: To validate with error username name password


When  To use enter error username and password 
Then To user click login button