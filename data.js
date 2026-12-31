let MENU_KEY = "hb_menu";
let POLL_KEY = "hb_polls";
let FB_KEY = "hb_feedback";
let VOTED_KEY = "hb_voted";

let sampleMenu = [
  { id: 1, name: "Masala Dosa", day: "Monday", meal: "Breakfast", category: "Veg", desc: "Crispy dosa with potato filling and chutney.", isSpecial: true, isToday: true, ratings: [5, 4, 5] , 
    nutrition: {
    calories: 350, 
    protein: 10, 
    carbs: 60,   
    fat: 15,      
    }},
  { id: 2, name: "Samosa chat", day: "Monday", meal: "Snacks", category: "Veg", desc: "Hot crispy samosa with chutney.", isSpecial: false, isToday: false, ratings: [4, 3],
    nutrition: {
    calories: 200, 
    protein: 5, 
    carbs: 30,   
    fat: 10,      
    }},
  { id: 3, name: "khichdi", day: "Monday", meal: "Dinner", category: "Veg", desc: "Rice cooked with fresh vegetables", isSpecial: false, isToday: false, ratings: [4, 4],
    nutrition: {
    calories: 250, 
    protein: 8, 
    carbs: 40,   
    fat: 12,      
    }},
  { id: 4, name: "Idli Vada", day: "Tuesday", meal: "Breakfast", category: "Veg", desc: "Soft idlis and two vadas with chutney.", isSpecial: false, isToday: false, ratings: [3, 4],
    nutrition: {
    calories: 150, 
    protein: 4, 
    carbs: 25,   
    fat: 8,      
    }},
  { id: 5, name: "Chicken Biryani", day: "Tuesday", meal: "Lunch", category: "Non-Veg", desc: "Spicy biryani served with raita.", isSpecial: true, isToday: false, ratings: [5, 5, 4], 
    nutrition: {
    calories: 400, 
    protein: 15, 
    carbs: 50,   
    fat: 20  ,      
    }},
  { id: 6, name:  "Pasta", day: "Wednesday", meal: "Snacks", category: "Special", desc: "pasta with tomato sauce", isSpecial: true, isToday: false, ratings: [4, 5] ,
    nutrition: {
    calories: 300, 
    protein: 10, 
    carbs: 50,   
    fat: 15,      
    }},
  { id: 7, name: "Chole Bhature", day: "Thursday", meal: "Dinner", category: "Veg", desc: "Spicy chickpeas with fluffy bhature.", isSpecial: false, isToday: false, ratings: [4, 4],
    nutrition: {
    calories: 250, 
    protein: 8, 
    carbs: 40,   
    fat: 12,      
    }},
  { id: 8, name: "Egg Curry", day: "Saturday", meal: "Dinner", category: "Non-Veg", desc: "Boiled eggs in onion tomato gravy.", isSpecial: false, isToday: false, ratings: [3, 2],
    nutrition: {
    calories: 250, 
    protein: 8, 
    carbs: 40,   
    fat: 12,      
    }},
  { id: 9, name: "Aloo Paratha", day: "Sunday", meal: "Breakfast", category: "Veg", desc: "Potato stuffed paratha with curd.", isSpecial: false, isToday: false, ratings: [4, 5], 
    nutrition: {
    calories: 250, 
    protein: 8, 
    carbs: 40,   
    fat: 12,      
    }},
  { id: 10, name: "Fruit Custard", day: "Sunday", meal: "Dessert", category: "Dessert", desc: "Cool custard with mixed fruits.", isSpecial: false, isToday: false, ratings: [4],
    nutrition: {
    calories: 350, 
    protein: 10, 
    carbs: 60,   
    fat: 15,      
    }},
];

let samplePolls = [
  {
    id: 1,
    question: "Sunday Special Dinner?",
    options: [
      { text: "Biryani", votes: 12 },
      { text: "Paneer Tikka", votes: 8 },
      { text: "Chole Bhature", votes: 5 }
    ]
  },
  {
    id: 2,
    question: "Best Evening Snack?",
    options: [
      { text: "Pasta", votes: 10 },
      { text: "Samosa Chat", votes: 12 }
    ]
  }
];

let sampleFeedback = [
  { id: 1, category: "Food Quality", text: "Monday Masala Dosa was very tasty!", name: "Anonymous", status: "Resolved" },
  { id: 2, category: "Hygiene", text: "Keep filled handwash bottlesnear washbasin.", name: "Anonymous", status: "Reviewed" },
  { id: 3, category: "Variety", text: "Please add tea along with coffee on Sunday.", name: "tanisha", status: "Pending" }
];

if (localStorage.getItem(MENU_KEY) === null) {
  localStorage.setItem(MENU_KEY, JSON.stringify(sampleMenu));
}
if (localStorage.getItem(POLL_KEY) === null) {
  localStorage.setItem(POLL_KEY, JSON.stringify(samplePolls));
}
if (localStorage.getItem(FB_KEY) === null) {
  localStorage.setItem(FB_KEY, JSON.stringify(sampleFeedback));
}
if (localStorage.getItem(VOTED_KEY) === null) {
  localStorage.setItem(VOTED_KEY, JSON.stringify([]));
}

function getMenu() {
  return JSON.parse(localStorage.getItem(MENU_KEY));
}
function saveMenu(list) {
  localStorage.setItem(MENU_KEY, JSON.stringify(list));
}
function getPolls() {
  return JSON.parse(localStorage.getItem(POLL_KEY));
}
function savePolls(list) {
  localStorage.setItem(POLL_KEY, JSON.stringify(list));
}
function getFeedback() {
  return JSON.parse(localStorage.getItem(FB_KEY));
}
function saveFeedback(list) {
  localStorage.setItem(FB_KEY, JSON.stringify(list));
}
function getVoted() {
  return JSON.parse(localStorage.getItem(VOTED_KEY));
}
function saveVoted(list) {
  localStorage.setItem(VOTED_KEY, JSON.stringify(list));
}

function getAvg(ratings) {
  if (ratings.length === 0) {
    return 0;
  }
  let total = 0;
  for (let i = 0; i < ratings.length; i++) {
    total = total + ratings[i];
  }
  return total / ratings.length;
}

function nextId(list) {
  let max = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i].id > max) {
      max = list[i].id;
    }
  }
  return max + 1;
}

function getBadgeClass(cat) {
  if (cat === "Veg") {
    return "badge veg";
  } else if (cat === "Non-Veg") {
    return "badge nonveg";
  } else if (cat === "Special") {
    return "badge special";
  } else {
    return "badge dessert";
  }
}

function getStatusClass(status) {
  if (status === "Resolved") {
    return "badge resolved";
  } else if (status === "Reviewed") {
    return "badge reviewed";
  } else {
    return "badge pending";
  }
}