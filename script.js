function updateClock() {
  let now = moment();
  let hours = now.hours();
  let minutes = now.minutes();
  let seconds = now.seconds();
  let ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12;
  hours = hours ? hours : 12; // 0 => 12

  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  document.getElementById('ampm').textContent = ampm;
}

setInterval(updateClock, 1000);
updateClock(); // initial call
