# NEIGHBOURLY AUDIT - FINAL PROJECT

## structure & accessibility
1. Wrong heading elements descending order, two h1 and h2 missing on the page
    - Where: h2 tag is missing in html page, there is one h1 in the header and one h1 in the .container element
    - Evidence: Problem is reported in the lighthouse report
    - Who it affects: It lowers the accessibility score in the lighthouse
    - Severity: medium

2. Lack of semantic html for screen readers to navigate the page
    - Where: Many elements are missing on the page
        + the header links are div tags instead of a tags,
        + no main section main,
        + .rsvp-btn buttons are div tags instead of button tags, 
        + .cards are div tags instead of article tags,
        + Footer is a div tag instead of footer tag, 
        + No labels for the form, no autocomplete and no required on the input tags,
        + No section tags to separate the page sections
    - Evidence: Main tag is reported in the lighthouse report, and the rest can be seen when inspecting the page in the elements tab
    - Who it affects: It lowers the accessibility and also screen reader that will be unable to detect main content of the page and buttons, understand the overall page structure.
    - Severity: medium

3. Unable to navigate the page efficiently with the keyboard
    - Where: In the HTML stucture of the page, proper tags are missing.
    - Evidence: When using the keyboard tab key, it is impossible to access the header link or the rsvp buttons on the cards.
    - Who it affects: Users with disabilities.
    - Severity: high

4. Not enough contrast on some elements on the page
    - Where: the div.about-text , div.event-meta, the div.card, the div.spots contrast have a low contrast score.
    - Evidence: It is reported in the lighthouse report, and also visible when inspecting the .about-text, .event-meta, .spots elements
    - Who it affects: Users with disabilities.
    - Severity: medium

5. No meta description on the page
    - Where: in the head of the page, there is no meta description tag
    - Evidence: It is reported in the lighthouse report.
    - Who it affects: The SEO of this website.
    - Severity: medium

## layout & responsive design

## JavaScript logic
## DOM & interaction
## Data & async · security
## Performance & code quality