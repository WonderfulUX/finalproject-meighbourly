import { loadEvents } from "../app.js";

// ELEMENTS
const eventsCtn = document.getElementById('events');
const select = document.getElementById('eventSelect');
const nav = document.querySelector('nav')

//MOBILE NAV FUNCTIONS
function togglemenu() {
    const backdrop = document.querySelector('.nav-backdrop')
    document.body.classList.toggle('locked')
    if (backdrop.classList.contains('pop')) {
        nav.classList.remove('slideIn')
        setTimeout(() => {
            backdrop.classList.remove('pop')
        }, 300)
    }
    else {
        backdrop.classList.add('pop')
        setTimeout(() => {
            nav.classList.add('slideIn')
        }, 100)
    }
}
function handleMobileNavigationClicks() {
    if (window.matchMedia("(width <= 650px)")) {
        document.querySelectorAll('.nav-item').forEach(navElement => {
            navElement.addEventListener('click', (e) => {
                e.preventDefault()
                togglemenu()
                setTimeout(() => {
                    location.href = e.target.href
                }, 600)

            })
        });
    }
}


// INIT FUNCTIONS
function sortEvents(eventsList) {
    eventsList.sort(function (a, b) {
        if (a.date > b.date) return 1;
        return -1;
    });
}

function renderEvents(list) {
    eventsCtn.innerHTML = '';
    for (let i = 0; i < list.length; i++) {
        let ev = list[i];
        let status;
        if (ev.spotsLeft === 0) {
            status = 'Full';
        } else {
            status = ev.spotsLeft + ' spots left';
        }
        const formattedDate = new Date(ev.date).toDateString()
        if (document.querySelector('.filter-btn.active').getAttribute('data-category'))
            eventsCtn.innerHTML += `
      <article class="card">
        <a class="rsvp-card-link ${ev.spotsLeft < 10 ? 'low' : ''} ${status === 'Full' ? 'full' : ''}" ${status !== 'Full' ? 'href="#rsvp"' : ''} data-id="${ev.id}">
          <img src"" loading="lazy" class="event-img img${ev.id}" alt="${ev.title} with Neighbourly community in Toronto"/>
          <h3>${ev.title}</h3>
          <div class="event-meta"> 
            <div class="event-date meta">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 1.5C16.2761 1.5 16.5 1.72386 16.5 2V3.5H18C20.4853 3.5 22.5 5.51472 22.5 8V18C22.5 20.4853 20.4853 22.5 18 22.5H6C3.51472 22.5 1.5 20.4853 1.5 18V8C1.5 5.51472 3.51472 3.5 6 3.5H7.5V2C7.5 1.72386 7.72386 1.5 8 1.5C8.27614 1.5 8.5 1.72386 8.5 2V3.5H15.5V2C15.5 1.72386 15.7239 1.5 16 1.5ZM2.5 10.5V18C2.5 19.933 4.067 21.5 6 21.5H18C19.933 21.5 21.5 19.933 21.5 18V10.5H2.5ZM6 4.5C4.067 4.5 2.5 6.067 2.5 8V9.5H21.5V8C21.5 6.067 19.933 4.5 18 4.5H16.5V6C16.5 6.27614 16.2761 6.5 16 6.5C15.7239 6.5 15.5 6.27614 15.5 6V4.5H8.5V6C8.5 6.27614 8.27614 6.5 8 6.5C7.72386 6.5 7.5 6.27614 7.5 6V4.5H6Z" fill-rule="evenodd" clip-rule="evenodd" fill="black"/>
                </svg>

                ${formattedDate}
            </div>
            <div class="event-location meta">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11.5116 7.54785C11.9965 7.45139 12.5001 7.50121 12.9569 7.69043C13.4135 7.87967 13.8034 8.20035 14.078 8.61133C14.3527 9.02245 14.4999 9.50555 14.4999 10C14.4999 10.663 14.2362 11.2987 13.7674 11.7676C13.2986 12.2364 12.6628 12.5 11.9999 12.5C11.5056 12.5 11.0222 12.3536 10.6112 12.0791C10.2002 11.8045 9.87952 11.4137 9.69029 10.957C9.50112 10.5003 9.45135 9.99752 9.54771 9.5127C9.64417 9.02774 9.88265 8.58206 10.2323 8.23242C10.5818 7.88292 11.0268 7.64436 11.5116 7.54785ZM11.9999 8.5C11.7032 8.5 11.4125 8.58811 11.1659 8.75293C10.9195 8.91769 10.7276 9.15195 10.6141 9.42578C10.5006 9.69987 10.4703 10.002 10.5282 10.293C10.5861 10.5838 10.7296 10.8508 10.9393 11.0605C11.149 11.2702 11.4161 11.4128 11.7069 11.4707C11.9979 11.5286 12.3 11.4993 12.5741 11.3857C12.848 11.2722 13.0822 11.0796 13.2469 10.833C13.4116 10.5864 13.4999 10.2966 13.4999 10C13.4999 9.60221 13.3417 9.22075 13.0604 8.93946C12.7791 8.65818 12.3976 8.50004 11.9999 8.5Z" fill-rule="evenodd" clip-rule="evenodd" fill="black"/>
                    <path d="M11.9891 2.04004C13.4367 2.03909 14.8565 2.43579 16.0936 3.1875C17.3307 3.93926 18.3378 5.01642 19.0038 6.30176C19.6697 7.58713 19.9693 9.03135 19.87 10.4756C19.7706 11.9198 19.276 13.3092 18.4403 14.4912L13.3846 21.2402C13.2241 21.4557 13.0155 21.6307 12.7752 21.751C12.5347 21.8713 12.2688 21.9334 11.9999 21.9326C11.7313 21.9335 11.4657 21.8719 11.2254 21.752C10.9853 21.632 10.7767 21.4572 10.6161 21.2422L5.55454 14.5C4.71719 13.3191 4.22135 11.9304 4.11997 10.4863C4.0186 9.04224 4.31615 7.59781 4.98032 6.31153C5.64449 5.02538 6.64962 3.94679 7.8856 3.19336C9.1217 2.43987 10.5415 2.04105 11.9891 2.04004ZM11.992 3.06543C10.3018 3.05916 8.66948 3.68279 7.41392 4.81445C6.15413 5.93903 5.35163 7.48747 5.15806 9.16504C4.96449 10.8426 5.39353 12.5331 6.36411 13.915L11.4149 20.6416C11.4829 20.7323 11.5713 20.8058 11.6727 20.8564C11.774 20.9071 11.8856 20.9336 11.9989 20.9336C12.1125 20.9339 12.2253 20.9081 12.327 20.8574C12.4286 20.8067 12.5167 20.7325 12.5848 20.6416L17.6288 13.9082C18.3169 12.9344 18.74 11.798 18.8563 10.6113C18.9726 9.42452 18.778 8.22759 18.2918 7.13867C17.8058 6.04982 17.045 5.1062 16.0838 4.40039C15.1228 3.69464 13.9948 3.25022 12.8104 3.11231C12.5389 3.08068 12.2654 3.06512 11.992 3.06543Z" fill-rule="evenodd" clip-rule="evenodd" fill="black"/>
                </svg>
                ${ev.location}
            </div>
            <div class="event-category meta">
                <img src="" class="meta-icon icon${ev.id}" alt="" />
                ${ev.category}
            </div>
        </div>
          <p class="event-desc">${ev.description}</p>
          <div class="spots">${status}</div>
          <div class="rsvp-btn">RSVP</div>
        </a>
      </article>
    `;
    }
    setImageslinks(list)
    addCardEvents()
}

function setImageslinks(events) {
    events.forEach(event => {
        document.querySelector(`.img${event.id}`).setAttribute('src', `${event.image}`)
        document.querySelector(`.icon${event.id}`).setAttribute('src', `${event.icon}`)
    })
}

function renderRecentEvents() {
    const rsvps = JSON.parse(localStorage.getItem('rsvps')) || [];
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

function fillEventSelect(events) {
    select.innerHTML = ''
    for (let i = 0; i < events.length; i++) {
        if (events[i].spotsLeft !== 0) select.innerHTML += '<option value="' + events[i].id + '">' + events[i].title + '</option>';
    }
}

// utilities
function updateSelectValue(id) {
    select.value = id;
}

function addCardEvents() {
    const cardLinks = document.querySelectorAll('.rsvp-card-link')
    cardLinks.forEach(cardLink => {
        cardLink.addEventListener('click', (e) => {
            const id = e.target.closest('.rsvp-card-link').getAttribute('data-id');
            updateSelectValue(id)
        })
    })
}

function handleSubmission(e) {
    e.preventDefault()
    if (!validateInputs()) return

    const userRsvps = JSON.parse(localStorage.getItem('rsvps')) || []
    const eventsArray = JSON.parse(localStorage.getItem('userAvailableEvents'))

    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let eventId = document.getElementById('eventSelect').value;

    let ev;
    for (let i = 0; i < eventsArray.length; i++) {
        if (eventsArray[i].id == eventId) ev = eventsArray[i];
    }

    userRsvps.push({ name: name, email: email, event: ev.title, date: ev.date, id: ev.id });
    localStorage.setItem('rsvps', JSON.stringify(userRsvps));

    document.getElementById('success').innerHTML = '✓  Thanks ' + name + ', your RSVP is confirmed';
    setTimeout(() => {
        document.querySelector('#success').classList.add('slideIn')
    }
        , 300)
    let rsvpEventsList = eventsArray.filter(event => event.title !== ev.title)

    localStorage.setItem('userAvailableEvents', JSON.stringify(rsvpEventsList))

    const activeCategory = document.querySelector('.filter-btn.active').getAttribute('data-category')
    if (activeCategory !== 'all') {
        filterByCategory(activeCategory)
    }
    else {
        sortEvents(rsvpEventsList);
        renderEvents(rsvpEventsList);
    }
    fillEventSelect(rsvpEventsList)
    renderRecentEvents();
    document.querySelector('#search').value = ''
    // document.querySelector('.rsvp-card') && createCancelEvent(ev.id)
}

function validateInputs() {
    let nameInput = document.getElementById('name').value;
    if (nameInput.includes('script') || nameInput.includes('<') || nameInput.includes('>')) sendError('name')
    let emailInput = document.getElementById('email').value;
    if (emailInput.includes('script') || emailInput.includes('<email') || emailInput.includes('>')) sendError('email')

    if (document.querySelector('.invalid')) return false
    else return true
}

function sendError(label) {
    document.querySelector(`input[id="${label}"]`).classList.add('invalid')
    document.querySelector('.error').textContent = `The ${label} value is incorrect`
    document.querySelector('.error').classList.add('slideIn')
    setTimeout(() => {
        document.querySelector('.error').classList.remove('slideIn')
    }
        , 5000)
}

// filter events
function handleSearch(searchInput) {
    const eventsArray = JSON.parse(localStorage.getItem('userAvailableEvents'))
    let term = searchInput.value;
    let results = [];
    for (let i = 0; i < eventsArray.length; i++) {
        if (eventsArray[i].title.toLowerCase().includes(term.toLowerCase())) {
            results.push(eventsArray[i]);
        }
    }
    sortEvents(results);
    renderEvents(results);
}

function filterByCategory(category) {
    const eventsList = JSON.parse(localStorage.getItem('userAvailableEvents'))
    if (category === 'all') {
        sortEvents(eventsList);
        renderEvents(eventsList);
        return;
    }
    let results = [];
    for (let i = 0; i < eventsList.length; i++) {
        if (eventsList[i].category == category) {
            results.push(eventsList[i]);
        }
    }
    sortEvents(results);
    renderEvents(results);
}

function createCancelEvent(eventId) {
    document.querySelector(`.rsvp-card[data-id='${eventId}'] .cancel`).addEventListener('click', () => cancelEvent(`${eventId}`))
}
function cancelEvent(eventId) {
    const allEvents = JSON.parse(localStorage.getItem('allEvents'))
    const [eventToRestore] = allEvents.filter(event => +event.id === +eventId)
    let rsvps = JSON.parse(localStorage.getItem('rsvps'))
    let userAvailableEvents = JSON.parse(localStorage.getItem('userAvailableEvents'))

    document.querySelector(`.rsvp-card[data-id='${eventId}']`).remove()
    userAvailableEvents.push(eventToRestore)
    rsvps = rsvps.filter(rsvp => +rsvp.id !== +eventId)


    localStorage.setItem('rsvps', JSON.stringify(rsvps))
    localStorage.setItem('userAvailableEvents', JSON.stringify(userAvailableEvents))

    loadEvents()
    const activeCategory = document.querySelector('.filter-btn.active').getAttribute('data-category')
    if (activeCategory !== 'all') {
        filterByCategory(activeCategory)
    }
}

export {
    handleMobileNavigationClicks,
    togglemenu,
    sortEvents,
    renderEvents,
    renderRecentEvents,
    fillEventSelect,
    addCardEvents,
    handleSubmission,
    handleSearch,
    filterByCategory
}