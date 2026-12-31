function showStats() {
  let menu = getMenu();
  let fb = getFeedback();
  let polls = getPolls();

  let pending = 0;
  let resolved = 0;
  for (let i = 0; i < fb.length; i++) {
    if (fb[i].status === "Pending") {
      pending = pending + 1;
    } else if (fb[i].status === "Resolved") {
      resolved = resolved + 1;
    }
  }

  let sum = 0;
  let best = menu[0];
  for (let i = 0; i < menu.length; i++) {
    sum = sum + getAvg(menu[i].ratings);
    if (getAvg(menu[i].ratings) > getAvg(best.ratings)) {
      best = menu[i];
    }
  }
  let avg = 0;
  if (menu.length > 0) {
    avg = (sum / menu.length).toFixed(1);
  }

  let votes = 0;
  for (let i = 0; i < polls.length; i++) {
    for (let j = 0; j < polls[i].options.length; j++) {
      votes = votes + polls[i].options[j].votes;
    }
  }

  let html = "";
  html = html + '<div class="stat-box"><h2>' + menu.length + '</h2>Total Dishes</div>';
  html = html + '<div class="stat-box"><h2>' + avg + ' ★</h2>Avg Rating</div>';
  html = html + '<div class="stat-box"><h2>' + fb.length + '</h2>Total Feedback</div>';
  html = html + '<div class="stat-box"><h2>' + pending + '</h2>Pending Feedback</div>';
  html = html + '<div class="stat-box"><h2>' + resolved + '</h2>Resolved Feedback</div>';
  html = html + '<div class="stat-box"><h2>' + votes + '</h2>Poll Votes</div>';
  document.getElementById("stats-area").innerHTML = html;

  if (best) {
    document.getElementById("popular-box").innerHTML = "<b>Most Popular Dish:</b> " + best.name + " (" + getAvg(best.ratings).toFixed(1) + " ★)";
  }
}

function saveFood(e) {
  e.preventDefault();
  let editId = document.getElementById("edit-id").value;
  let name = document.getElementById("f-name").value;
  let day = document.getElementById("f-day").value;
  let meal = document.getElementById("f-meal").value;
  let category = document.getElementById("f-cat").value;
  let desc = document.getElementById("f-desc").value;
  let isSpecial = document.getElementById("f-special").checked;
  let isToday = document.getElementById("f-today").checked;
  let calVal = document.getElementById("f-cal").value;
let proVal = document.getElementById("f-protein").value;
let carbVal = document.getElementById("f-carbs").value;
let fatVal = document.getElementById("f-fat").value;

let nutritionData = {
  calories: calVal === "" ? null : Number(calVal),
  protein: proVal === "" ? null : Number(proVal),
  carbs: carbVal === "" ? null : Number(carbVal),
  fat: fatVal === "" ? null : Number(fatVal)
};

  let menu = getMenu();

  if (editId === "") {
    menu.push({
      id: nextId(menu),
      name: name,
      day: day,
      meal: meal,
      category: category,
      desc: desc,
      isSpecial: isSpecial,
      isToday: isToday,
      nutrition: nutritionData,
      ratings: []
    });
    document.getElementById("food-msg").innerText = "Dish added!";
  } else {
    for (let i = 0; i < menu.length; i++) {
      if (menu[i].id === Number(editId)) {
        menu[i].name = name;
        menu[i].day = day;
        menu[i].meal = meal;
        menu[i].category = category;
        menu[i].desc = desc;
        menu[i].isSpecial = isSpecial;
        menu[i].isToday = isToday;
        menu[i].nutrition = nutritionData;
      }
    }
    document.getElementById("food-msg").innerText = "Dish updated!";
  }

  saveMenu(menu);
  resetForm();
  loadAdmin();
}

function editFood(id) {
  let menu = getMenu();
  for (let i = 0; i < menu.length; i++) {
    if (menu[i].id === id) {
      let f = menu[i];
      document.getElementById("edit-id").value = f.id;
      document.getElementById("f-name").value = f.name;
      document.getElementById("f-day").value = f.day;
      document.getElementById("f-meal").value = f.meal;
      document.getElementById("f-cat").value = f.category;
      document.getElementById("f-desc").value = f.desc;
      document.getElementById("f-special").checked = f.isSpecial;
      document.getElementById("f-today").checked = f.isToday;
      let n = dish.nutrition || {};
document.getElementById("f-cal").value = (n.calories !== null && n.calories !== undefined) ? n.calories : "";
document.getElementById("f-protein").value = (n.protein !== null && n.protein !== undefined) ? n.protein : "";
document.getElementById("f-carbs").value = (n.carbs !== null && n.carbs !== undefined) ? n.carbs : "";
document.getElementById("f-fat").value = (n.fat !== null && n.fat !== undefined) ? n.fat : "";
      document.getElementById("save-btn").innerText = "Update Dish";
    }
  }
}

function deleteFood(id) {
  let menu = getMenu();
  let newList = [];
  for (let i = 0; i < menu.length; i++) {
    if (menu[i].id !== id) {
      newList.push(menu[i]);
    }
  }
  saveMenu(newList);
  loadAdmin();
}

function resetForm() {
  document.getElementById("edit-id").value = "";
  document.getElementById("f-name").value = "";
  document.getElementById("f-desc").value = "";
  document.getElementById("f-special").checked = false;
  document.getElementById("f-today").checked = false;
  document.getElementById("f-cal").value = "";
document.getElementById("f-protein").value = "";
document.getElementById("f-carbs").value = "";
document.getElementById("f-fat").value = "";
  document.getElementById("save-btn").innerText = "Add Dish";
}

function showAdminMenu() {
  let menu = getMenu();
  let rows = "";
  for (let i = 0; i < menu.length; i++) {
    let f = menu[i];
    rows = rows + "<tr>";
    rows = rows + "<td>" + f.name + "</td>";
    rows = rows + "<td>" + f.day + "</td>";
    rows = rows + "<td>" + f.meal + "</td>";
    rows = rows + "<td>" + f.category + "</td>";
    let n = f.nutrition || {};
let calText = (n.calories !== null && n.calories !== undefined) ? n.calories + ' kcal' : 'Not set';
let proText = (n.protein !== null && n.protein !== undefined) ? n.protein + 'g' : '-';
let carbText = (n.carbs !== null && n.carbs !== undefined) ? n.carbs + 'g' : '-';
let fatText = (n.fat !== null && n.fat !== undefined) ? n.fat + 'g' : '-';
rows = rows + '<td>' + calText + '<br><small>P:' + proText + ' C:' + carbText + ' F:' + fatText + '</small></td>';
    rows = rows + "<td>" + getAvg(f.ratings).toFixed(1) + " ★</td>";
    rows = rows + '<td><button class="gray-btn small-btn" onclick="editFood(' + f.id + ')">Edit</button> ';
    rows = rows + '<button class="red-btn small-btn" onclick="deleteFood(' + f.id + ')">Delete</button></td>';
    rows = rows + "</tr>";
  }
  document.getElementById("admin-food-list").innerHTML = rows;
}

function setStatus(id, newStatus) {
  let list = getFeedback();
  for (let i = 0; i < list.length; i++) {
    if (list[i].id === id) {
      list[i].status = newStatus;
    }
  }
  saveFeedback(list);
  loadAdmin();
}

function showAdminFeedback() {
  let list = getFeedback();
  let cats = ["Food Quality", "Variety", "Hygiene", "Service", "Other"];
  let trendHtml = "";
  for (let c = 0; c < cats.length; c++) {
    let count = 0;
    for (let i = 0; i < list.length; i++) {
      if (list[i].category === cats[c]) {
        count = count + 1;
      }
    }
    trendHtml = trendHtml + "<p><b>" + cats[c] + ":</b> " + count + " feedback</p>";
  }
  document.getElementById("trend-area").innerHTML = trendHtml;

  let html = "";
  for (let i = 0; i < list.length; i++) {
    let f = list[i];
    html = html + '<div class="fb-card">';
    html = html + '<b>' + f.category + '</b> <span class="' + getStatusClass(f.status) + '">' + f.status + '</span>';
    html = html + '<p>' + f.text + '</p>';
    html = html + '<small>By: ' + f.name + '</small><br>';
    html = html + '<button class="gray-btn small-btn" onclick="setStatus(' + f.id + ', \'Pending\')">Pending</button>';
    html = html + '<button class="gray-btn small-btn" onclick="setStatus(' + f.id + ', \'Reviewed\')">Reviewed</button>';
    html = html + '<button class="green-btn small-btn" onclick="setStatus(' + f.id + ', \'Resolved\')">Resolved</button>';
    html = html + '</div>';
  }
  document.getElementById("admin-fb-list").innerHTML = html;
}

function makePoll(e) {
  e.preventDefault();
  let q = document.getElementById("p-q").value;
  let parts = document.getElementById("p-opts").value.split(",");
  let opts = [];
  for (let i = 0; i < parts.length; i++) {
    let text = parts[i].trim();
    if (text !== "") {
      opts.push({ text: text, votes: 0 });
    }
  }
  let polls = getPolls();
  polls.push({ id: nextId(polls), question: q, options: opts });
  savePolls(polls);

  document.getElementById("p-q").value = "";
  document.getElementById("p-opts").value = "";
  document.getElementById("poll-msg").innerText = "Poll created!";
  loadAdmin();
}

function removePoll(id) {
  let polls = getPolls();
  let newList = [];
  for (let i = 0; i < polls.length; i++) {
    if (polls[i].id !== id) {
      newList.push(polls[i]);
    }
  }
  savePolls(newList);
  loadAdmin();
}

function showAdminPolls() {
  let polls = getPolls();
  let html = "";
  for (let i = 0; i < polls.length; i++) {
    let p = polls[i];
    let total = 0;
    for (let j = 0; j < p.options.length; j++) {
      total = total + p.options[j].votes;
    }

    html = html + '<div class="card"><h4>' + p.question + '</h4>';
    for (let j = 0; j < p.options.length; j++) {
      let opt = p.options[j];
      let per = 0;
      if (total > 0) {
        per = Math.round((opt.votes / total) * 100);
      }
      html = html + '<p>' + opt.text + ': ' + opt.votes + ' votes (' + per + '%)</p>';
      html = html + '<div class="bar-bg"><div class="bar-fill" style="width:' + per + '%"></div></div>';
    }
    html = html + '<button class="red-btn small-btn" onclick="removePoll(' + p.id + ')">Delete Poll</button></div>';
  }
  document.getElementById("admin-poll-list").innerHTML = html;
}

function loadAdmin() {
  showStats();
  showAdminMenu();
  showAdminFeedback();
  showAdminPolls();
}

loadAdmin();