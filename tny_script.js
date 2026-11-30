"use strict";

/* New Perspectives on HTML5 and CSS3, Tutorial 9: Countdown Clock */

/* Execute immediately and update the clock once each second. */
runClock();
setInterval(runClock, 1000);

/* Create and display the countdown to the next New Year. */
function runClock() {
   var currentDay = new Date();
   var dateStr = currentDay.toLocaleDateString();
   var timeStr = currentDay.toLocaleTimeString();
   document.getElementById("dateNow").innerHTML = dateStr + "<br />" + timeStr;

   var newYear = new Date(currentDay.getFullYear() + 1, 0, 1);
   var daysLeft = (newYear - currentDay) / (1000 * 60 * 60 * 24);
   var hrsLeft = (daysLeft - Math.floor(daysLeft)) * 24;
   var minsLeft = (hrsLeft - Math.floor(hrsLeft)) * 60;
   var secsLeft = (minsLeft - Math.floor(minsLeft)) * 60;

   document.getElementById("days").textContent = Math.floor(daysLeft);
   document.getElementById("hrs").textContent = Math.floor(hrsLeft);
   document.getElementById("mins").textContent = Math.floor(minsLeft);
   document.getElementById("secs").textContent = Math.floor(secsLeft);
}
