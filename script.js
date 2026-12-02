// script.js

// Display the current date in weekday, month, day, year format

const now = new Date(); // Shows current date/time (https://javascript.info/variables and https://javascript.info/date)

const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']; // Array of weekday names (https://javascript.info/array)

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']; // Array of month names (https://javascript.info/array)

const weekday = weekdays[now.getDay()]; // Gets the current weekday name (https://javascript.info/date)
const month = months[now.getMonth()]; // Gets the current month name (https://javascript.info/date)
const day = now.getDate(); // Gets the current day of the month (https://javascript.info/date)
const year = now.getFullYear(); // Gets the current year (https://javascript.info/date)

document.getElementById('currentDate').textContent = weekday + ', ' + month + ' ' + day + ', ' + year; // Displays the current date in the format "Weekday, Month Day, Year" (https://javascript.info/searching-elements-dom and https://javascript.info/dom-nodes)



// Custom greeting based on the time of day

const hours = now.getHours();

let greeting = 'Hello, Student!'; // Default greeting

if (hours < 12) {
    greeting = 'Good Morning, Student!☀️';
} else if (hours < 18) {
    greeting = 'Good Afternoon, Student!🌤️';
} else {
    greeting = 'Good Evening, Student!🌙';
} // Sets greeting based on the time of day (https://javascript.info/ifelse)

document.getElementById('greeting').textContent = greeting; // Updates the greeting in the "hello" section based on the time of day

// Display a random success tip from the array

const tips = [
    "Stay organized with a daily planner.",
    "Take regular breaks to boost productivity.",
    "Engage in campus activities to enhance your social life.",
    "Utilize online resources for academic support.",
    "Maintain a healthy lifestyle with proper nutrition and exercise.",
    "Connect with peers and mentors for guidance and support.",
    "Set achievable goals and track your progress regularly.",
    "Practice mindfulness and stress management techniques.",
    "Explore internships and volunteer opportunities to gain experience.",
    "Stay informed about campus events and announcements.",
    "Seek help when needed and don't hesitate to ask questions.",
    "Balance your academic and social life for overall well-being.",
    "Take advantage of library resources and study spaces.",
    "Participate in study groups to enhance learning and collaboration.",
    "Stay motivated by celebrating small achievements and milestones.",
    "Keep a positive mindset and embrace challenges as learning opportunities.",
    "Treat yourself to occasional rewards for your hard work and dedication.",
    "Make sure you get enough sleep to maintain focus and energy throughout the day.",
    "Stay connected with friends and family for emotional support and encouragement.",
    "Explore new hobbies and interests to enrich your student experience.",
]; // Array of success tips (https://javascript.info/array)