# NEIGHBOURLY AUDIT - FINAL PROJECT

## structure & accessibility
1. Wrong heading elements descending order, two h1 and h2 missing on the page.
    - Where: in the index.html, lines 11 and 23 for the h1.
    - Evidence: Problem is reported in the lighthouse report.
    - Who it affects: It lowers the accessibility score in the lighthouse
    - root cause: <h2> tag is missing and there are two h1s, there can only be one per html page.
    - Severity: Low, this is not good for SEO, but it's not critical.

2. Lack of semantic html for screen readers to navigate the page.
    - Where: Many elements are missing on the page.
        + index.html, lines 14-15-16, the header links are <div> tags instead of a tags, and have onclick functions to get to the right sections,
        + index.html, no main section main,
        + js/app.js, line 49, .rsvp-btn buttons are <div> tags instead of <button> tags, 
        + js/app.js, line 44, .cards are <div> tags instead of article tags,
        + index.html, line 59, Footer is a <div> tag instead of footer tag, 
        + index.html, lines 40-41-42-43, No labels for the form, no autocomplete and no required on the <input> tags,
        + index.html, lines 23-38-48-53, No section tags to separate the page sections (results, contact section, recent events, about section)
    - Evidence: <main> tag is reported in the lighthouse report, and the rest can be seen when inspecting the page in the elements tab.
    - Who it affects: It lowers the accessibility and also screen reader that will be unable to detect main content of the page and buttons, understand the overall page structure.
    - root cause: The developer did not use the proper html tags in the html file and in the html structure of the dynamic elements injected on the page.
    - Severity: High, this will affect the screen readers ability to understand the page element and navigation.

3. Unable to navigate the page efficiently with the keyboard.
    - Where: In the HTML stucture of the page.
    - Evidence: When using the keyboard tab key, it is impossible to access the header link or the rsvp buttons on the cards.
    - Who it affects: Users with disabilities.
    - root cause: Accessible tags are missing like a for links, in the card that are <div> tags instead of <button> or <a> tags.
    - Severity: High, this will affect the screen readers ability to understand the page element and navigation.

4. No meta description on the page.
    - Where: in the <head> of the page.
    - Evidence: It is reported in the lighthouse report.
    - Who it affects: The SEO of this website.
    - root cause: there is no <meta name="description"> tag in the <head> section.
    - Severity: Low, this is best for SEO to have a meta description.

## layout & responsive design
5. Not enough contrast on some elements on the page
    - Where: The the div.about-text , div.event-meta, the div.card, the div.spots elements.
    - Evidence: It is reported in the lighthouse report, and also visible when inspecting the .about-text, .event-meta, .spots elements.
    - Who it affects: Users with disabilities.
    - root cause: The chosen colors don't give enough contrast with the background of their container.
    - Severity: High, people with visual disabilities would not be able to understand all the information displayed on the page.

6. Bad responsive behaviour on header and .container elements.
    - Where: Under 1155px the header and .container section of the page are impacted.
    - Evidence: There's a horizontal scrollbar showing.
    - Who it affects: Any user with a small device like small tablet or mobile.
    - root cause: There are no media-queries or right css properties to handle the edge case when the viewport width is getting smaller, the .container element has a fixed width of 1100px.
    - Severity: High, this will affect the navigation on mobile and could lead the users to leave the page.

## JavaScript logic
7. All events are showing 0 spot left 
    - Where: In the index.html, in every every card.
    - Evidence: every card has "0 spot left" mentioned.
    - Who it affects: The users, the will think that the cannot rsvp to any event.
    - root cause: js/app.js, line 38, when can see that there are several events with available spots, instead of checking if the amount of spots is equals to 0 it actually reassigns the spotsLeft property to 0.
    - Severity: High, this could mislead the users into thinking that there are no events for them.

8. Search not working correctly.
    - Where: js/app.js, line 68.
    - Evidence: When typing in the search bar, the list is not filtered.
    - Who it affects: The search feature on the page.
    - root cause: Wrong event, the input event does not exist in javascript.
    - Severity: Medium, the user will probably use the search to find the right event so they might miss what they are looking for if there are more events, but now it's not critical.

## DOM & interaction

9. Inconsitent behaviour when clicking on filter tabs.
    - Where: Where: js/app.js, line 82.
    - Evidence: When printing out the the event target sometimes the span element shows up instead of the button that has the category dataset.
    - Who it affects: The filtering feature on the page.
    - root cause: the event is passed down to the span child element of the button.btn-filter.
    - Severity: Medium, the user will probably use the filters to find the right event so they might miss what they are looking for if there are more events, but now it's not critical.

10. Left offset when clicking on card rsvp button.
    - Where: In each event card.
    - Evidence: When clicking on a rsvp button, we can observe a shift from the left of the page to the left border of the form.
    - Who it affects: The users navigation.
    - root cause: It is cause by the .container overflowing out of the viewport.
    - Severity: Low, the user can still get to the rsvp section.

## Data & async · security
11. Unsecure request to an API with http.
    - Where: js/app.js, line 100.
    - Evidence: Error loggued in the console when the application is deployed on Github pages.
    - Who it affects: The weather feature on the page.
    - root cause: Fetch function argument is an url with a http protocol instead of https.
    - Severity: Low, the data is still retrieve and there's no sensitive information sent by the user.

12. Type error when trying to display the fetch data.
    - Where: js/app.js, line 102.
    - Evidence: Error loggued in the console "Uncaught (in promise) TypeError".
    - Who it affects: The weather section.
    - root cause: we are trying to display the results without waiting for the data to be retrieved, there should be another .then allowing to process the data first before trying to feed the html.
    - Severity: Low, it's is just not displaying the result, but it's not impacting the navigation whatsoever.

13. API key displayed in the console.
    - Where: js/app.js, line 6.
    - Evidence: "newsletter key loaded DEMO-KEY-not-real-123" loggued in the console.
    - Who it affects: The security of the application.
    - root cause: The developer did not remove the console printing out the API key.
    - Severity: High, this is sensitive information that could be used by hackers.

## Performance & code quality
14. Javascript code is not optimized.
    - Where: Javascript code.
    - Evidence: It cannot really be seen when using the application.
    - Who it affects: The future developer.
    - root cause: Only var used for variables, also all code is written in only one javascript file instead of breaking it down into multiple file with utility functions.
    - Severity: Medium, just for the maintainabilty, and readability of the code, it would be better to make changes.