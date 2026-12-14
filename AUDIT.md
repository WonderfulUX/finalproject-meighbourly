# NEIGHBOURLY AUDIT - FINAL PROJECT

## structure & accessibility
1. Wrong heading elements descending order, two h1 and h2 missing on the page
    - Where: index.html, h2 tag is missing there, index.html, lines 11 and 23, there are two h1s
    - Evidence: Problem is reported in the lighthouse report
    - Who it affects: It lowers the accessibility score in the lighthouse
    - Severity: Medium

2. Lack of semantic html for screen readers to navigate the page
    - Where: Many elements are missing on the page
        + index.html, lines 14-15-16, the header links are div tags instead of a tags, and have onclick functions to get to the right sections
        + index.html, no main section main,
        + js/app.js, line 49, .rsvp-btn buttons are div tags instead of button tags, 
        + js/app.js, line 44, .cards are div tags instead of article tags,
        + index.html, line 59, Footer is a div tag instead of footer tag, 
        + index.html, lines 40-41-42-43, No labels for the form, no autocomplete and no required on the input tags,
        + index.html, lines 23-38-48-53, No section tags to separate the page sections (results, contact section, recent events, about section)
    - Evidence: Main tag is reported in the lighthouse report, and the rest can be seen when inspecting the page in the elements tab
    - Who it affects: It lowers the accessibility and also screen reader that will be unable to detect main content of the page and buttons, understand the overall page structure.
    - Severity: Medium

3. Unable to navigate the page efficiently with the keyboard
    - Where: In the HTML stucture of the page, proper tags are missing, links, buttons are replaced by div tags.
    - Evidence: When using the keyboard tab key, it is impossible to access the header link or the rsvp buttons on the cards.
    - Who it affects: Users with disabilities.
    - Severity: High

4. No meta description on the page
    - Where: in the head of the page, there is no meta description tag
    - Evidence: It is reported in the lighthouse report.
    - Who it affects: The SEO of this website.
    - Severity: Medium

## layout & responsive design
5. Not enough contrast on some elements on the page
    - Where: the div.about-text , div.event-meta, the div.card, the div.spots contrast have a low contrast score.
    - Evidence: It is reported in the lighthouse report, and also visible when inspecting the .about-text, .event-meta, .spots elements
    - Who it affects: Users with disabilities.
    - Severity: Medium

6. Bad responsive behaviour on header and .container elements
    - Where: Under 1155px the header and .container section of the page are impacted
    - Evidence: There's a horizontal scrollbar showing
    - Who it affects: Any user with a small device like small tablet or mobile
    - Severity: High

## JavaScript logic
7. All events are showing 0 spot left 
    - Where: In each event card, it is displayed 0 spot left  
    - Evidence: js/app.js, line 38, when can see that there are several events with available spots, instead of checking if the amount of spots is equals to 0 it actually reassigns the spotsLeft property to 0.
    - Who it affects: The users, the will think that the cannot rsvp to any event.
    - Severity: High

8. Search not working correctly
    - Where: js/app.js, line 68, the input event does not exist
    - Evidence: When typing in the search bar, the list is not filtered.
    - Who it affects: The search feature on the page
    - Severity: Low

## DOM & interaction

9. Inconsitent behaviour when clicking on 
    - Where: Where: js/app.js, line 68, the event is flowing down to the span element contained in the button.btn-filter
    - Evidence: When printing out the the event target sometimes the span element shows up instead of the button that has the category dataset.
    - Who it affects: The filtering feature on the page
    - Severity: Low

10. Left offset when clicking on card rsvp button
    - Where: In each event card
    - Evidence: When clicking on a rsvp button, we can observe a shift from the left of the page to the left border of the form
    - Who it affects: The users navigation
    - Severity: Low

## Data & async · security
11. Unsecure request to an API with http
    - Where: js/app.js, line 100, fetch argument is an url with a http protocol instead of https
    - Evidence: Error loggued in the console when the application is deployed on Github pages
    - Who it affects: The weather feature on the page
    - Severity: Low

12. Type error when trying to display the fetch data
    - Where: js/app.js, line 102, we are trying to display the results without waiting for the data to be retrieved
    - Evidence: Error loggued in the console "Uncaught (in promise) TypeError"
    - Who it affects: The weather section
    - Severity: Low

13. API key displayed in the console
    - Where: js/app.js, line 6, 
    - Evidence: "newsletter key loaded DEMO-KEY-not-real-123" loggued in the console
    - Who it affects: The security of the application
    - Severity: High

## Performance & code quality
14. Javascript code is not optimized
    - Where: Javascript code
    - Evidence: Only var used for variables, also all code is written in only one javascript file instead of breaking it down into multiple file with utility functions.
    - Who it affects: The future developer
    - Severity: High