import { addCardEvents, fillEventSelect, filterByCategory, handleMobileNavigationClicks, handleSearch, handleSubmission, renderEvents, renderRecentEvents, sortEvents, togglemenu } from "./utilities/utilityFnc.js";

const menuBtn = document.getElementById('menu-toggle')
const backdrop = document.querySelector('.nav-backdrop')
const filterButtons = document.querySelectorAll('.filter-btn');

function init() {
  loadEvents();
  loadWeather();
  renderRecentEvents();
}

init();


// EVENTS
window.addEventListener('resize', handleMobileNavigationClicks)
window.addEventListener('load', handleMobileNavigationClicks)

menuBtn.addEventListener('click', () => togglemenu())
backdrop.addEventListener('click', (e) => { e.target.classList.contains('pop') && togglemenu() })
document.getElementById('rsvp-form').addEventListener('submit', (e) => handleSubmission(e));
document.getElementById('search').addEventListener('keyup', (e) => handleSearch(e.target));
filterButtons.forEach(button => button.addEventListener('click', (e) => {
  let category = e.target.closest('.filter-btn').dataset.category;
  document.querySelector('.active').classList.remove('active')
  e.target.closest('.filter-btn').classList.add('active')
  filterByCategory(category)
}))


success.addEventListener('click', () => success.classList.remove('slideIn'))
document.getElementById('name').addEventListener('click', (e) => e.target.classList.remove('invalid'))
document.getElementById('email').addEventListener('click', (e) => e.target.classList.remove('invalid'))
document.querySelector('.error').addEventListener('click', (e) => e.target.classList.remove('slideIn'))



// ASYNC
export function loadEvents() {
  if (!localStorage.getItem('allEvents')) {
    fetch('data/events.json')
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        const eventsList = data
        localStorage.setItem('allEvents', JSON.stringify(eventsList))
        localStorage.setItem('userAvailableEvents', JSON.stringify(eventsList))
        sortEvents(eventsList);
        renderEvents(eventsList);
        fillEventSelect(eventsList);
        addCardEvents()
      });
  }
  else {
    const eventsList = JSON.parse(localStorage.getItem('userAvailableEvents'));
    sortEvents(eventsList);
    renderEvents(eventsList);
    fillEventSelect(eventsList);
    addCardEvents()
  }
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