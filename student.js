function openTab(name) {
  let names = ["home", "menu", "rating", "community"];
  for (let i = 0; i < names.length; i++) {
    let page = document.getElementById(names[i] + "-page");
    let btn = document.getElementById("btn-" + names[i]);
    if (names[i] === name) {
      page.className = "";
      btn.className = "tab active";
    } else {
      page.className = "hide";
      btn.className = "tab";
    }
  }
  showAll();
}

function formatNutritionValue(val, unit) {
  if (val === undefined || val === null || val === "") {
    return "Not set";
  }
  return val + " " + unit;
}

function makeCard(food, showStars) {
  let avg = getAvg(food.ratings).toFixed(1);
  let cls = "card";
  if (food.isSpecial || food.isToday) {
    cls = "card special-card";
  }

  let html = '<div class="' + cls + '">';
  html = html + '<h4>' + food.name + '</h4>';
  html = html + '<p><small>' + food.day + ' - ' + food.meal + '</small></p>';
  html = html + '<span class="' + getBadgeClass(food.category) + '">' + food.category + '</span>';
  if (food.isToday) {
    html = html + '<span class="badge special">Today</span>';
  }
  html = html + '<p>' + food.desc + '</p>';
  let n = food.nutrition || {};
  html = html + '<div class="nutrition-box">';
  html = html + '  <span><b>Cal:</b> ' + formatNutritionValue(n.calories, "kcal") + '</span>';
  html = html + '  <span><b>Protein:</b> ' + formatNutritionValue(n.protein, "g") + '</span>';
  html = html + '  <span><b>Carbs:</b> ' + formatNutritionValue(n.carbs, "g") + '</span>';
  html = html + '  <span><b>Fat:</b> ' + formatNutritionValue(n.fat, "g") + '</span>';
  html = html + '</div>';
  html = html + '<p><b>Rating: ' + avg + ' / 5</b> (' + food.ratings.length + ' votes)</p>';

  if (showStars) {
    for (let s = 1; s <= 5; s++) {
      html = html + '<button class="star-btn" onclick="rateFood(' + food.id + ', ' + s + ')">' + s + ' ★</button>';
    }
  }

  html = html + '</div>';
  return html;
}

function showHome() {
  let menu = getMenu();
  let specialHtml = "";
  for (let i = 0; i < menu.length; i++) {
    if (menu[i].isToday) {
      specialHtml = specialHtml + makeCard(menu[i], false);
    }
  }
  document.getElementById("home-special").innerHTML = specialHtml;

  let copy = [];
  for (let i = 0; i < menu.length; i++) {
    copy.push(menu[i]);
  }
  copy.sort(function(a, b) {
    return getAvg(b.ratings) - getAvg(a.ratings);
  });

  let topHtml = "";
  for (let i = 0; i < 3 && i < copy.length; i++) {
    topHtml = topHtml + makeCard(copy[i], false);
  }
  document.getElementById("home-top").innerHTML = topHtml;

  let polls = getPolls();
  let pollHtml = "";
  for (let i = 0; i < polls.length; i++) {
    pollHtml = pollHtml + makePoll(polls[i], true);
  }
  document.getElementById("home-polls").innerHTML = pollHtml;
}

function pickDay(day) {
  document.getElementById("day-filter").value = day;
  showMenu();
}

function clearFilters() {
  document.getElementById("search-box").value = "";
  document.getElementById("day-filter").value = "All";
  document.getElementById("meal-filter").value = "All";
  document.getElementById("type-filter").value = "All";
  showMenu();
}

function showMenu() {
  let menu = getMenu();
  let search = document.getElementById("search-box").value.toLowerCase();
  let day = document.getElementById("day-filter").value;
  let meal = document.getElementById("meal-filter").value;
  let type = document.getElementById("type-filter").value;

  let found = [];
  for (let i = 0; i < menu.length; i++) {
    let f = menu[i];
    let okName = f.name.toLowerCase().indexOf(search) !== -1;
    let okDay = (day === "All" || f.day === day);
    let okMeal = (meal === "All" || f.meal === meal);
    let okType = (type === "All" || f.category === type);
    if (okName && okDay && okMeal && okType) {
      found.push(f);
    }
  }

  let box = document.getElementById("menu-list");
  if (found.length === 0) {
    box.innerHTML = "<p>No matching dish found.</p>";
    return;
  }

  let slots = ["Breakfast", "Lunch", "Snacks", "Dinner"];
  let html = "";
  for (let s = 0; s < slots.length; s++) {
    let mealHtml = "";
    for (let i = 0; i < found.length; i++) {
      if (found[i].meal === slots[s]) {
        mealHtml = mealHtml + makeCard(found[i], false);
      }
    }
    if (mealHtml !== "") {
      html = html + "<h3>" + slots[s] + "</h3><div class='grid'>" + mealHtml + "</div>";
    }
  }
  box.innerHTML = html;
}

function rateFood(id, star) {
  let menu = getMenu();
  for (let i = 0; i < menu.length; i++) {
    if (menu[i].id === id) {
      menu[i].ratings.push(star);
    }
  }
  saveMenu(menu);
  showAll();
}

function showRatings() {
  let menu = getMenu();
  if (menu.length === 0) {
    return;
  }

  let best = menu[0];
  let worst = menu[0];
  let mostVoted = menu[0];
  for (let i = 1; i < menu.length; i++) {
    if (getAvg(menu[i].ratings) > getAvg(best.ratings)) {
      best = menu[i];
    }
    if (getAvg(menu[i].ratings) < getAvg(worst.ratings)) {
      worst = menu[i];
    }
    if (menu[i].ratings.length > mostVoted.ratings.length) {
      mostVoted = menu[i];
    }
  }

  let sumHtml = "";
  sumHtml = sumHtml + '<div class="stat-box"><b>Best Dish</b><p>' + best.name + ' (' + getAvg(best.ratings).toFixed(1) + ' ★)</p></div>';
  sumHtml = sumHtml + '<div class="stat-box"><b>Most Popular</b><p>' + mostVoted.name + ' (' + mostVoted.ratings.length + ' votes)</p></div>';
  sumHtml = sumHtml + '<div class="stat-box"><b>Lowest Rated</b><p>' + worst.name + ' (' + getAvg(worst.ratings).toFixed(1) + ' ★)</p></div>';
  document.getElementById("rating-summary").innerHTML = sumHtml;

  let cards = "";
  for (let i = 0; i < menu.length; i++) {
    cards = cards + makeCard(menu[i], true);
  }
  document.getElementById("rating-cards").innerHTML = cards;
}

function alreadyVoted(pollId) {
  let voted = getVoted();
  for (let i = 0; i < voted.length; i++) {
    if (voted[i] === pollId) {
      return true;
    }
  }
  return false;
}

function vote(pollId, optIndex) {
  if (alreadyVoted(pollId)) {
    return;
  }
  let polls = getPolls();
  for (let i = 0; i < polls.length; i++) {
    if (polls[i].id === pollId) {
      polls[i].options[optIndex].votes = polls[i].options[optIndex].votes + 1;
    }
  }
  savePolls(polls);

  let voted = getVoted();
  voted.push(pollId);
  saveVoted(voted);
  showAll();
}

function makePoll(poll, preview) {
  let total = 0;
  let winner = "None";
  let max = -1;
  for (let i = 0; i < poll.options.length; i++) {
    total = total + poll.options[i].votes;
    if (poll.options[i].votes > max) {
      max = poll.options[i].votes;
      winner = poll.options[i].text;
    }
  }

  let html = '<div class="card"><h4>' + poll.question + '</h4>';
  for (let i = 0; i < poll.options.length; i++) {
    let opt = poll.options[i];
    let per = 0;
    if (total > 0) {
      per = Math.round((opt.votes / total) * 100);
    }
    html = html + '<p>' + opt.text + ' - ' + opt.votes + ' votes (' + per + '%)</p>';
    html = html + '<div class="bar-bg"><div class="bar-fill" style="width:' + per + '%"></div></div>';
    if (!preview && !alreadyVoted(poll.id)) {
      html = html + '<button class="green-btn small-btn" onclick="vote(' + poll.id + ', ' + i + ')">Vote</button>';
    }
  }
  html = html + '<p><small><b>Top Choice: ' + winner + '</b></small></p></div>';
  return html;
}

function hideOrShowName() {
  let checked = document.getElementById("fb-anon").checked;
  let box = document.getElementById("name-box");
  if (checked) {
    box.className = "hide";
  } else {
    box.className = "";
  }
}

function sendFeedback(e) {
  e.preventDefault();
  let cat = document.getElementById("fb-cat").value;
  let text = document.getElementById("fb-msg").value;
  let anon = document.getElementById("fb-anon").checked;
  let user = document.getElementById("fb-user").value;

  let name = "Anonymous";
  if (!anon && user !== "") {
    name = user;
  }

  let list = getFeedback();
  list.unshift({
    id: nextId(list),
    category: cat,
    text: text,
    name: name,
    status: "Pending"
  });
  saveFeedback(list);

  document.getElementById("fb-msg").value = "";
  document.getElementById("fb-done").innerText = "Feedback sent!";
  showCommunity();
}

function showCommunity() {
  let polls = getPolls();
  let pollHtml = "";
  for (let i = 0; i < polls.length; i++) {
    pollHtml = pollHtml + makePoll(polls[i], false);
  }
  document.getElementById("poll-area").innerHTML = pollHtml;

  let list = getFeedback();
  let fbHtml = "";
  for (let i = 0; i < list.length; i++) {
    let f = list[i];
    fbHtml = fbHtml + '<div class="fb-card">';
    fbHtml = fbHtml + '<b>' + f.category + '</b> ';
    fbHtml = fbHtml + '<span class="' + getStatusClass(f.status) + '">' + f.status + '</span>';
    fbHtml = fbHtml + '<p>' + f.text + '</p>';
    fbHtml = fbHtml + '<small>By: ' + f.name + '</small></div>';
  }
  document.getElementById("feedback-board").innerHTML = fbHtml;
}

function showAll() {
  showHome();
  showMenu();
  showRatings();
  showCommunity();
}

showAll();