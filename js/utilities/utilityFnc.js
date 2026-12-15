
// ELEMENTS
const eventsCtn = document.getElementById('events');
const select = document.getElementById('eventSelect');
const nav = document.querySelector('nav')

//MOBILE NAV FUNCTIONS
function togglemenu(backdrop) {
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
                }, 650)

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
        eventsCtn.innerHTML += `
      <article class="card">
        <a class="rsvp-card-link ${status === 'Full' ? 'full' : ''}" ${status !== 'Full' ? 'href="#rsvp"' : ''} data-id="${ev.id}">
          <h3>${ev.title}</h3>
          <div class="event-meta">  ${ev.date} &middot; ${ev.location} &middot; ${ev.category}</div>
          <p class="event-desc">${ev.description}</p>
          <div class="spots">${status}</div>
          <div class="rsvp-btn">RSVP</div>
        </a>
      </article>
    `;
    }
    addCardEvents()
}

function renderRecentEvents() {
    const rsvps = JSON.parse(localStorage.getItem('rsvps')) || [];
    let list = document.getElementById('recent-list');
    list.innerHTML = '';
    for (let i = 0; i < rsvps.length; i++) {
        list.innerHTML += '<li class="rsvp-card"> <strong>' + rsvps[i].name + '</strong> is going to <strong>' + rsvps[i].event + '</strong> on some date</li>';
    }
    if (document.querySelector('.rsvp-card')) document.querySelector('.no-rsvps').classList.add('dnone')
    else document.querySelector('.no-rsvps').classList.remove('dnone')
    setTimeout(() => {
        document.querySelector('#success').innerHTML = ''
    }, 2000)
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
    const userRsvps = JSON.parse(localStorage.getItem('rsvps')) || []
    const eventsArray = JSON.parse(localStorage.getItem('availableEvents'))
    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let eventId = document.getElementById('eventSelect').value;

    let ev;
    for (let i = 0; i < eventsArray.length; i++) {
        if (eventsArray[i].id == eventId) ev = eventsArray[i];
    }

    userRsvps.push({ name: name, email: email, event: ev.title });
    localStorage.setItem('rsvps', JSON.stringify(userRsvps));

    document.getElementById('success').innerHTML = 'Thanks ' + name + ', see you there!';
    const rsvpEventsList = eventsArray.filter(event => event.title !== ev.title)
    console.log(rsvpEventsList)
    localStorage.setItem('availableEvents', JSON.stringify(rsvpEventsList))
    renderEvents(rsvpEventsList)
    fillEventSelect(rsvpEventsList)
    renderRecentEvents();
}

// filter events
function handleSearch(searchInput) {
    const eventsArray = JSON.parse(localStorage.getItem('availableEvents'))
    let term = searchInput.value;
    let results = [];
    for (let i = 0; i < eventsArray.length; i++) {
        if (eventsArray[i].title.toLowerCase().includes(term.toLowerCase())) {
            results.push(eventsArray[i]);
        }
    }
    renderEvents(results);
}

function filterByCategory(target) {
    const eventsList = JSON.parse(localStorage.getItem('availableEvents'))
    let category = target.closest('.filter-btn').dataset.category;
    if (category == 'all') {
        renderEvents(eventsList);
        return;
    }
    let results = [];
    for (let i = 0; i < eventsList.length; i++) {
        if (eventsList[i].category == category) {
            results.push(eventsList[i]);
        }
    }
    renderEvents(results);
}

function updateDisplay(selectedEvent) {
    updateList(selectedEvent)
    updateSelect(selectedEvent)
}

function updateList(event) {
    event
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