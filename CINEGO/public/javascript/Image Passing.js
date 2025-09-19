// const params = new URLSearchParams(window.location.search);
// const imgSrc = params.get('imgSrc');
// if (imgSrc) {
sessionStorage.setItem("day", "Sun");
sessionStorage.setItem("date", "18");
sessionStorage.setItem("time", "11:00");
console.log("From ImagePassing:"+sessionStorage.getItem("imageLink"));
// document.getElementById('image').src = sessionStorage.getItem("imageLink");
// }

function setDate(date, day){
    sessionStorage.setItem("date", date);
    sessionStorage.setItem("day", day);
} 

function setTime(time){
    sessionStorage.setItem("time", time);
}