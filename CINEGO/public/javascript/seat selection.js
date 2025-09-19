var selectedSeats = [];
var no_seats= 0;
const dangerousCharacters = ["<", ">", "&", "'", '"', "`", "/", "\\", "(", ")", "{", "}", "[", "]", "=", ";", ":"];

// used this code as a reference https://youtu.be/zhwgLIyC97U?si=O2qUNE1-WXEnUNlJ

let seats = document.querySelector(".all-seats");
// loop 60 times to add 60 seats
for (var i = 0; i < 59; i++) {
  // make a random number that can either be 1 or 2
  let randint = Math.floor(Math.random() * 2);
  // have a 50/50 chance whether a seat is displayed as booked or not
  let booked = randint === 1 ? "booked" : "";
  // insert a check box for each seat and have the id be dependant on the index (i + 2 because the loop starts at 0 and seat 1 has already been defined)
  seats.insertAdjacentHTML(
    "beforeend",
    '<input type="checkbox" name="tickets" id="s' +
      (i + 2) +
      '" + onclick="setSeats(' + (i + 2) + ')"/><label for="s' + // onclick calls the setSeats function with the seat number as a parameter
      (i + 2) +
      '" class="seat ' +
      booked +
      '"></label>'
  );
}

// have variables count and amount increment for each seat that has been selected, these will be displayed on the seat selection page
// count is the number of seats that have been selected and amount is the price
let tickets = seats.querySelectorAll("input");
tickets.forEach((ticket) => {
  ticket.addEventListener("change", () => {
    
    let amount = document.querySelector(".amount").innerHTML;
    let count = document.querySelector(".count").innerHTML;
    amount = Number(amount);
    count = Number(count);

    if (ticket.checked) {
      count += 1;
      amount += 8;
    } else {
      count -= 1;
      amount -= 8;
    }
    document.querySelector(".amount").innerHTML = amount;
    no_seats = count;
    document.querySelector(".count").innerHTML = count;
    sessionStorage.setItem("amount",amount);
  });

});


// Value of seats are assigned for 10 columns in each row with each row starting and incrementing from an A.
// Based on the value assigned to each seat, we can deduce the row (by threshood) and column.
function setSeats(number){
  var seat = "";
  if (number<=10){
    seat = 'A'+number;
  }else if(number <=20){
    seat = 'B'+(number-10);
  }else if(number <= 30){
    seat = 'C'+(number-20);
  }else if(number <=40){
    seat = 'D'+(number-30);
  }else if(number <= 50){
    seat = 'E'+(number-40);
  }else{
    seat = 'F'+(number-50);
  }

  // If user selects the same seat again then the user wants to remove the seat, which is updated in the array by filtering it out.
  if(selectedSeats.includes(seat)){
      selectedSeats = selectedSeats.filter(id => id !== seat);
  }else{
    selectedSeats.push(seat); // else add the value.
  }
  // Store seats value in sessionStorage.
  sessionStorage.setItem("seat", selectedSeats);
}

function verifyInput_Redirect(){
  var email = document.getElementById("email").value; // Get the email value.

  // Performing a black-list technique.
  var dangerous = false; // used to identify existence of dangerous characters in email, defined by the variable 'dangerousCharacters' at the beginning of the file.
  for(let element in dangerousCharacters){
    if(email.includes(element)){
      dangerous=true; // contains dangerous elements
      break;
    }
  }


  // Predications for a valid email includes '@', '.com', not null and dangerous is still false.
  if (email.includes('@') & email.includes('.com') & email != "" & no_seats != 0 & !dangerous){
    window.location.href= "/confirmation";
  }else{
    alert("Please enter a valid email and select seats");
  }
};