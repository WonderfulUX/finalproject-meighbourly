import {
  updateRsvpEventSelection,
  handleSubmission,
  renderEvents,
  renderRsvps,
} from "./utilities/logic.js";
import {
  addGridCardsClickEvent,
  filterEvents,
  handleMobileNavigationClicks,
  sortEvents,
  togglemenu
} from "./utilities/utilityFnc.js";

const menuBtn = document.getElementById('menu-toggle')
const backdrop = document.querySelector('.nav-backdrop')
const filterButtons = document.querySelectorAll('.filter-btn');

function init() {
  loadEvents();
  loadWeather();
  renderRsvps();
}

init();


// EVENTS
window.addEventListener('resize', handleMobileNavigationClicks)
window.addEventListener('load', handleMobileNavigationClicks)

menuBtn.addEventListener('click', () => togglemenu())
backdrop.addEventListener('click', (e) => { e.target.classList.contains('pop') && togglemenu() })
document.getElementById('rsvp-form').addEventListener('submit', (e) => handleSubmission(e));
document.getElementById('search').addEventListener('keyup', (e) => filterEvents(e));
filterButtons.forEach(button => button.addEventListener('click', (e) => filterEvents(e)))

document.getElementById('name').addEventListener('click', (e) => e.target.classList.remove('invalid'))
document.getElementById('email').addEventListener('click', (e) => e.target.classList.remove('invalid'))
success.addEventListener('click', () => success.classList.remove('slideIn'))
document.querySelector('.error-alert').addEventListener('click', (e) => e.target.classList.remove('slideIn'))
document.querySelector('.cancel-alert').addEventListener('click', (e) => e.target.classList.remove('slideIn'))



// ASYNC
export function loadEvents() {
  if (!localStorage.getItem('allEvents')) {
    fetch('data/events.json')
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        let eventsList = data

        //Toi filter out past events 
        // eventsList = eventsList.filter(event => {
        //   return new Date(event.date) > new Date
        // })

        localStorage.setItem('allEvents', JSON.stringify(eventsList))
        localStorage.setItem('userAvailableEvents', JSON.stringify(eventsList))
        sortEvents(eventsList);
        renderEvents(eventsList);
        updateRsvpEventSelection(eventsList);
        addGridCardsClickEvent()
      });
  }
  else {
    const eventsList = JSON.parse(localStorage.getItem('userAvailableEvents'));
    sortEvents(eventsList);
    renderEvents(eventsList);
    updateRsvpEventSelection(eventsList);
    addGridCardsClickEvent()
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

export {
  renderEvents
}