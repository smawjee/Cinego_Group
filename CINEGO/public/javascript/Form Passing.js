
// set source file destination, manipulate elements which are supposed to show the date, time and day by using data stored in sessionStorage.
document.getElementById("image").src =  sessionStorage.getItem("imageLink");
document.getElementById("Date").innerText = "Date and time: " + sessionStorage.getItem("date") + " " +sessionStorage.getItem("day") + " " + sessionStorage.getItem("time");

document.getElementById("Seats").innerText = "Seats: "+sessionStorage.getItem("seat");
document.getElementById("Cost").innerText = "Cost: £"+sessionStorage.getItem("amount");