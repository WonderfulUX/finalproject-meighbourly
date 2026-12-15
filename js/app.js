// Neighbourly events app
// v0.3 - last updated by contractor

var events = [];
var rsvps = [];

function loadEvents() {
  fetch('data/events.json')
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      events = data;
      sortEvents();
      renderEvents(events);
      fillEventSelect();
      console.log('events', events);
    });
}

function sortEvents() {
  events.sort(function (a, b) {
    if (a.date > b.date) return 1;
    return -1;
  });
}

function renderEvents(list) {
  var container = document.getElementById('events');
  container.innerHTML = '';
  for (var i = 0; i < list.length; i++) {
    var ev = list[i];
    var status;
    if (ev.spotsLeft === 0) {
      status = 'Full';
    } else {
      status = ev.spotsLeft + ' spots left';
    }
    container.innerHTML += `
      <article class="card">
        <a class="rsvp-card-link" href="#rsvp" onclick="goToRsvp(${ev.id})">
          <h3>${ev.title}</h3>
          <div class="event-meta">  ${ev.date} &middot; ${ev.location} &middot; ${ev.category}</div>
          <p class="event-desc">${ev.description}</p>
          <div class="spots">${status}</div>
          <div class="rsvp-btn">RSVP</div>
        </a>
      </article>
    `;
  }
}

function fillEventSelect() {
  var select = document.getElementById('event-select');
  for (var i = 0; i < events.length; i++) {
    select.innerHTML += '<option value="' + events[i].id + '">' + events[i].title + '</option>';
  }
}

function goToRsvp(id) {
  document.getElementById('event-select').value = id;
  location.href = '#rsvp';
}

// search
document.getElementById('search').addEventListener('keyup', function () {
  var term = document.getElementById('search').value;
  var results = [];
  for (var i = 0; i < events.length; i++) {
    if (events[i].title.toLowerCase().includes(term.toLowerCase())) {
      results.push(events[i]);
    }
  }
  renderEvents(results);
});

// category filter
var buttons = document.querySelectorAll('.filter-btn');
for (var b = 0; b < buttons.length; b++) {
  buttons[b].addEventListener('click', function (e) {
    var category = e.target.closest('.filter-btn').dataset.category;
    if (category == 'all') {
      renderEvents(events);
      return;
    }
    var results = [];
    for (var i = 0; i < events.length; i++) {
      if (events[i].category == category) {
        results.push(events[i]);
      }
    }
    renderEvents(results);
  });
}

// weather for the centre (Toronto)
function loadWeather() {
  fetch('https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m')
    .then(function (response) {
      var data = response.json();
      return data

    })
    .then(data => {
      document.getElementById('weather').innerHTML =
        'Today at the centre: ' + data.current.temperature_2m + '&deg;C';
    })
    ;
}

// RSVP form
document.getElementById('rsvp-form').addEventListener('submit', function (e) {
  var name = document.getElementById('name').value;
  var email = document.getElementById('email').value;
  var eventId = document.getElementById('event-select').value;

  if (name == '') {
    alert('Please enter your name');
  }

  var ev;
  for (var i = 0; i < events.length; i++) {
    if (events[i].id == eventId) ev = events[i];
  }

  rsvps.push({ name: name, email: email, event: ev.title });
  localStorage.setItem('rsvps', rsvps);

  document.getElementById('success').innerHTML = 'Thanks ' + name + ', see you there!';
  renderRecent();
});

function renderRecent() {
  rsvps = JSON.parse(localStorage.getItem('rsvps')) || [];
  var list = document.getElementById('recent-list');
  list.innerHTML = '';
  for (var i = 0; i < rsvps.length; i++) {
    list.innerHTML += '<li>' + rsvps[i].name + ' is going to ' + rsvps[i].event + '</li>';
  }
}

const menuBtn = document.getElementById('menu-toggle')
const backdrop = document.querySelector('.nav-backdrop')
const nav = document.querySelector('nav')

menuBtn.addEventListener('click', togglemenu)
backdrop.addEventListener('click', (e) => {
  if (e.target.classList.contains('pop')) togglemenu()
})

function togglemenu() {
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


function init() {
  loadEvents();
  loadWeather();
  renderRecent();
}

init();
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

window.addEventListener('resize', handleMobileNavigationClicks)
window.addEventListener('load', handleMobileNavigationClicks)