import { addCardEvents, fillEventSelect, filterByCategory, handleMobileNavigationClicks, handleSearch, handleSubmission, renderEvents, renderRecentEvents, sortEvents, togglemenu } from "./utilities/utilityFnc.js";

let eventsList = [];
let rsvps = JSON.parse(localStorage.getItem('rsvps')) || [];

const menuBtn = document.getElementById('menu-toggle')
const backdrop = document.querySelector('.nav-backdrop')
const filterButtons = document.querySelectorAll('.filter-btn');

function init() {
  loadEvents();
  loadWeather();
  renderRecentEvents(rsvps);
}

init();


// EVENTS
window.addEventListener('resize', handleMobileNavigationClicks)
window.addEventListener('load', handleMobileNavigationClicks)

menuBtn.addEventListener('click', () => togglemenu(backdrop))
backdrop.addEventListener('click', (e) => { e.target.classList.contains('pop') && togglemenu(backdrop) })
document.getElementById('rsvp-form').addEventListener('submit', (e) => handleSubmission(e, eventsList, rsvps));
document.getElementById('search').addEventListener('keyup', (e) => handleSearch(e.target, eventsList));
filterButtons.forEach(button => button.addEventListener('click', (e) => filterByCategory(e.target, eventsList)))



// ASYNC
function loadEvents() {
  fetch('data/events.json')
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      eventsList = data;
      sortEvents(eventsList);
      renderEvents(eventsList);
      fillEventSelect(eventsList);
      addCardEvents()
    });
}

function loadWeather() {
  fetch('https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m')
    .then(function (response) {
      let data = response.json();
      return data
    })
    .then(data => {
      document.getElementById('weather').innerHTML =
        'Today at the centre: ' + data.current.temperature_2m + '&deg;C';
    })
    ;
}