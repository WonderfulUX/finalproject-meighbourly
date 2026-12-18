import {
    feedEventContainer,
    setImageLinks,
    addGridCardsClickEvent,
    sortEvents,
    getFromLocalStorage,
    sendToLocalStorage,
    validInputs,
    showAlert
} from './utilityFnc.js'
import { loadEvents } from '../app.js';

const eventsCtn = document.getElementById('events');
const select = document.getElementById('eventSelect');

// render event in main grid
export function renderEvents(list) {
    eventsCtn.innerHTML = '';
    feedEventContainer(eventsCtn, list)
    setImageLinks(list)
    addGridCardsClickEvent()
}

export function renderRsvps() {
    const rsvps = getFromLocalStorage('rsvps') || [];
    let list = document.getElementById('recent-list');
    list.innerHTML = '';
    for (let i = 0; i < rsvps.length; i++) {
        list.innerHTML += '<li class="rsvp-card" data-id="' + rsvps[i].id + '"> <span><strong>' + rsvps[i].name + '</strong> is going to <strong>' + rsvps[i].event + '</strong> on <strong>' + new Date(rsvps[i].date).toDateString() + '</strong></span><button class="cancel">Cancel RSVP</button></li>';
    }

    if (document.querySelector('.rsvp-card')) document.querySelector('.no-rsvps').classList.add('dnone')
    else document.querySelector('.no-rsvps').classList.remove('dnone')
    setTimeout(() => {
        document.querySelector('#success').classList.remove('slideIn')
    }, 5000)

    rsvps.forEach(rsvp => createCancelEvent(rsvp.id))
}

export function updateRsvpEventSelection(events) {
    select.innerHTML = ''
    for (let i = 0; i < events.length; i++) {
        if (events[i].spotsLeft !== 0) select.innerHTML += '<option value="' + events[i].id + '">' + events[i].title + '</option>';
    }
}


// category filtering
export function checkCategoryFiltering() {
    const activeCategory = document.querySelector('.filter-btn.active').getAttribute('data-category')
    const eventsList = JSON.parse(localStorage.getItem('userAvailableEvents'))
    if (activeCategory === 'all') {
        sortEvents(eventsList);
        renderEvents(eventsList);
        return;
    }
    let results = [];
    for (let i = 0; i < eventsList.length; i++) {
        if (eventsList[i].category === activeCategory) {
            results.push(eventsList[i]);
        }
    }
    sortEvents(results);
    renderEvents(results);
}

// rsvp form submission
export function handleSubmission(e) {
    e.preventDefault()
    if (!validInputs()) return

    const userRsvps = getFromLocalStorage('rsvps') || []
    const eventsArray = getFromLocalStorage('userAvailableEvents')

    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let eventId = document.getElementById('eventSelect').value;

    let ev;
    for (let i = 0; i < eventsArray.length; i++) {
        if (eventsArray[i].id == eventId) ev = eventsArray[i];
    }

    userRsvps.push({ name: name, email: email, event: ev.title, date: ev.date, id: ev.id });
    sendToLocalStorage('rsvps', userRsvps);

    showAlert('success', '', ev, name);
    setTimeout(() => { document.querySelector('#success').classList.add('slideIn') }, 300)

    let rsvpEventsList = eventsArray.filter(event => event.title !== ev.title)
    sendToLocalStorage('userAvailableEvents', rsvpEventsList)
    checkCategoryFiltering()
    updateRsvpEventSelection(rsvpEventsList)
    renderRsvps();
    document.querySelector('#search').value = ''
}

// Rsvps cancelling
function createCancelEvent(eventId) {
    document.querySelector(`.rsvp-card[data-id='${eventId}'] .cancel`).addEventListener('click', () => cancelEvent(`${eventId}`))
}

function cancelEvent(eventId) {
    const allEvents = getFromLocalStorage('allEvents')
    const [eventToRestore] = allEvents.filter(event => +event.id === +eventId)
    let rsvps = getFromLocalStorage('rsvps')
    let userAvailableEvents = getFromLocalStorage('userAvailableEvents')

    document.querySelector(`.rsvp-card[data-id='${eventId}']`).remove()
    showAlert('cancel', '', eventToRestore)

    userAvailableEvents.push(eventToRestore)
    rsvps = rsvps.filter(rsvp => +rsvp.id !== +eventId)

    sendToLocalStorage('rsvps', rsvps)
    sendToLocalStorage('userAvailableEvents', userAvailableEvents)

    loadEvents()
    checkCategoryFiltering()

}