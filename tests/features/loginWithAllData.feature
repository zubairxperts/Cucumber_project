@alldata
Feature: To validate Login functionality with all data


@sanity
Scenario Outline: To validate login function with valid and invalid test data 

Given To user launch chrome browser 
When to user enter username "<username>" and password "<password>"
Then To user click login button 


Examples:
    |username | password|

    | standard_user |secret_sauce|
    |locked_out_user|secret_sauce|
    |problem_user |secret_sauce|
    |performance_glitch_user |secret_sauce|
    |error_user|secret_sauce|
    |visual_user |secret_sauce|
