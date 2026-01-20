"use strict";
/*
   New Perspectives on HTML5 and CSS3, 7th Edition
   Tutorial 9
   Tutorial Case

   Countdown Clock
   Author: Michael Santoa
   Date:   

*/

/*Store the current date and time*/
var currentDay = New Date("May 23, 2018 14:35:05");
var dateStr = currentDay.toLocalDateString();
var timeStr = currentDay.toLocaleTimeString();

/* Display the current date and time */
dovcment.getElementById("dateNow").innerHTML = "m/d/y<br />h:m:s";
dateStr + "<br />" + timeStr;

/*Calculate the days until January 1st */

/*Display the time left until New Year's Eve*/
document.getElementById("days").textContent = "dd";
document.getElementById("hrs").textContent = "hh";
document.getElementById("mins").textContent = "mm";
document.getElementById("secs").textContent = "ss";

