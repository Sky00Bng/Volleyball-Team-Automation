// ============================================================
// VOLLEYBALL TEAM MANAGER - app.js
// Topics: Variables, Data Types, Operators, Functions,
// If/Else, Loops, Objects, Arrays, Array Methods,
// String Methods, HTML DOM, DOM Elements, DOM HTML,
// Events, Event Listeners, Arrow Functions, Classes,
// JSON, Async/Await, Promises, Destructuring
// ============================================================


// =====================
// VARIABLES & DATA TYPES
// =====================
let players = [];              // array (data type)
let matches = [];              // array (data type)

const teamName = "Thunder Spikes";  // string (data type)
const maxPlayers = 15;              // number (data type)
let isLoading = false;              // boolean (data type)


// =====================
// CLASS - Player
// =====================
class Player {
  constructor(name, number, position, nationality) {
    this.id          = Date.now() + Math.random();
    this.name        = name;
    this.number      = number;
    this.position    = position;
    this.nationality = nationality;
  }

  getInfo() {
    return "#" + this.number + " - " + this.name + " (" + this.position + ")";
  }
}


// =====================
// CLASS - Match
// =====================
class Match {
  constructor(opponent, date, venue, type) {
    this.id         = Date.now() + Math.random();
    this.opponent   = opponent;
    this.date       = date;
    this.venue      = venue;
    this.type       = type;
    this.ourScore   = null;
    this.theirScore = null;
  }

  getResult() {
    if (this.ourScore === null) return "Not played";

    // if / else
    if (this.ourScore > this.theirScore) {
      return "WIN";
    } else if (this.ourScore < this.theirScore) {
      return "LOSS";
    } else {
      return "DRAW";
    }
  }
}


// =====================
// PROMISE - load saved data
// =====================
function loadData() {
  return new Promise(function (resolve) {
    setTimeout(function () {

      // JSON - parse from localStorage
      const savedPlayers = localStorage.getItem("vb_players");
      const savedMatches = localStorage.getItem("vb_matches");

      if (savedPlayers) {
        players = JSON.parse(savedPlayers);
      }
      if (savedMatches) {
        matches = JSON.parse(savedMatches);
      }

      resolve("Data loaded");
    }, 100);
  });
}


// =====================
// ASYNC / AWAIT - start app
// =====================
async function initApp() {
  isLoading = true;

  const message = await loadData();
  console.log(message);

  // DOM - update page title + string method
  const title = document.getElementById("pageTitle");
  title.textContent = "🏐 " + teamName.toUpperCase() + " - Manager";

  isLoading = false;

  showAllPlayers();
  showMatches();
}


// =====================
// SAVE - JSON stringify
// =====================
function saveData() {
  localStorage.setItem("vb_players", JSON.stringify(players));
  localStorage.setItem("vb_matches", JSON.stringify(matches));
}


// =====================
// TAB SWITCHING - DOM
// =====================
function showTab(tabName) {
  const tabs = ["players", "matches", "scores"];

  // for loop
  for (let i = 0; i < tabs.length; i++) {
    document.getElementById("tab-" + tabs[i]).style.display = "none";
  }

  document.getElementById("tab-" + tabName).style.display = "block";

  if (tabName === "scores") {
    fillMatchSelect();
    showResults();
    showSummary();
  }
}


// =====================
// ADD PLAYER
// =====================
function addPlayer() {
  // DOM - get input values
  const name        = document.getElementById("playerName").value.trim();       // string method: trim
  const number      = document.getElementById("playerNumber").value.trim();
  const position    = document.getElementById("playerPosition").value;
  const nationality = document.getElementById("playerNationality").value.trim();

  // if / else - validation
  if (name === "" || number === "" || position === "") {
    showToast("Please fill in name, number and position!");
    return;
  }

  // operator - check max limit
  if (players.length >= maxPlayers) {
    showToast("Team is full! Max " + maxPlayers + " players.");
    return;
  }

  // new Player using class
  const newPlayer = new Player(name, number, position, nationality);

  // array method - push
  players.push(newPlayer);

  saveData();
  showAllPlayers();
  showToast(name + " added to the team!");

  // clear inputs
  document.getElementById("playerName").value        = "";
  document.getElementById("playerNumber").value      = "";
  document.getElementById("playerPosition").value    = "";
  document.getElementById("playerNationality").value = "";
}


// =====================
// SHOW ALL PLAYERS - DOM innerHTML
// =====================
function showAllPlayers() {
  // DOM - getElementById
  const list  = document.getElementById("playerList");
  const count = document.getElementById("playerCount");

  count.textContent = players.length;

  if (players.length === 0) {
    list.innerHTML = "<p>No players added yet.</p>";
    return;
  }

  // array method - map + join
  list.innerHTML = players.map(function (player, index) {
    const national = player.nationality ? " | " + player.nationality : "";
    return "<p>" +
      player.getInfo() + national +
      " &nbsp;<button onclick='deletePlayer(" + index + ")'>Delete</button>" +
      "</p>";
  }).join("");
}


// =====================
// SEARCH PLAYERS - String Methods + Array filter
// =====================
function searchPlayers() {
  // string method - toLowerCase
  const keyword = document.getElementById("searchInput").value.toLowerCase();

  if (keyword === "") {
    showAllPlayers();
    return;
  }

  // array method - filter
  const filtered = players.filter(function (player) {
    // string method - includes
    return player.name.toLowerCase().includes(keyword) ||
           player.position.toLowerCase().includes(keyword);
  });

  const list  = document.getElementById("playerList");
  const count = document.getElementById("playerCount");

  count.textContent = filtered.length;

  if (filtered.length === 0) {
    list.innerHTML = "<p>No players found for: <b>" + keyword + "</b></p>";
    return;
  }

  // array method - map + join
  list.innerHTML = filtered.map(function (player) {
    const national = player.nationality ? " | " + player.nationality : "";
    return "<p>" + player.getInfo() + national + "</p>";
  }).join("");
}


// =====================
// DELETE PLAYER
// =====================
function deletePlayer(index) {
  // array method - splice
  const removed = players.splice(index, 1);
  saveData();
  showAllPlayers();
  showToast(removed[0].name + " removed.");
}


// =====================
// ADD MATCH
// =====================
function addMatch() {
  const opponent = document.getElementById("opponent").value.trim();
  const date     = document.getElementById("matchDate").value;
  const venue    = document.getElementById("matchVenue").value.trim();
  const type     = document.getElementById("matchType").value;

  if (opponent === "" || date === "") {
    showToast("Please enter opponent and date!");
    return;
  }

  const newMatch = new Match(opponent, date, venue, type);

  // array method - push
  matches.push(newMatch);

  saveData();
  showMatches();
  showToast("Match vs " + opponent + " scheduled!");

  document.getElementById("opponent").value   = "";
  document.getElementById("matchDate").value  = "";
  document.getElementById("matchVenue").value = "";
}


// =====================
// SHOW MATCHES - for loop
// =====================
function showMatches() {
  const list = document.getElementById("matchList");

  if (matches.length === 0) {
    list.innerHTML = "<p>No matches scheduled yet.</p>";
    return;
  }

  // array method - sort by date
  const sorted = [...matches].sort(function (a, b) {
    return a.date > b.date ? 1 : -1;
  });

  let html = "";

  // for loop
  for (let i = 0; i < sorted.length; i++) {
    const match = sorted[i];

    // string method - toUpperCase
    html += "<p>" + match.date + " vs <b>" + match.opponent.toUpperCase() + "</b>";

    if (match.venue !== "") {
      html += " @ " + match.venue;
    }

    html += " [" + match.type + "]";
    html += " &nbsp;<button onclick='deleteMatch(\"" + match.id + "\")'>Delete</button></p>";
  }

  list.innerHTML = html;
}


// =====================
// DELETE MATCH
// =====================
function deleteMatch(id) {
  // array method - filter
  matches = matches.filter(function (m) {
    return String(m.id) !== String(id);
  });

  saveData();
  showMatches();
  showToast("Match removed.");
}


// =====================
// FILL MATCH SELECT - DOM createElement
// =====================
function fillMatchSelect() {
  const select = document.getElementById("matchSelect");
  select.innerHTML = "<option value=''>-- Select a match --</option>";

  // array method - forEach
  matches.forEach(function (match, index) {
    const option = document.createElement("option");  // DOM - createElement
    option.value = index;
    option.text  = match.date + " vs " + match.opponent;
    select.appendChild(option);                        // DOM - appendChild
  });
}


// =====================
// UPDATE SCORE - Destructuring
// =====================
function updateScore() {
  // destructuring
  const { value: selectedIndex } = document.getElementById("matchSelect");
  const { value: ourVal }        = document.getElementById("ourScore");
  const { value: theirVal }      = document.getElementById("theirScore");

  if (selectedIndex === "" || ourVal === "" || theirVal === "") {
    showToast("Please fill all fields!");
    return;
  }

  const our   = parseInt(ourVal);
  const their = parseInt(theirVal);

  // operators - range check
  if (our < 0 || their < 0 || our > 3 || their > 3) {
    showToast("Sets won must be between 0 and 3!");
    return;
  }

  matches[selectedIndex].ourScore   = our;
  matches[selectedIndex].theirScore = their;

  saveData();
  showToast("Score saved!");
  showResults();
  showSummary();

  document.getElementById("ourScore").value   = "";
  document.getElementById("theirScore").value = "";
}


// =====================
// SHOW RESULTS
// =====================
function showResults() {
  const list = document.getElementById("resultList");

  // array method - filter
  const played = matches.filter(function (m) {
    return m.ourScore !== null;
  });

  if (played.length === 0) {
    list.innerHTML = "<p>No results yet.</p>";
    return;
  }

  list.innerHTML = played.map(function (match) {
    const result = match.getResult();
    return "<p>" + match.date + " vs " + match.opponent +
      " | " + match.ourScore + " - " + match.theirScore + " sets" +
      " → <b>" + result + "</b></p>";
  }).join("");
}


// =====================
// SEASON SUMMARY - reduce + arrow function
// =====================
function showSummary() {
  const summaryDiv = document.getElementById("summary");

  const played = matches.filter(function (m) {
    return m.ourScore !== null;
  });

  if (played.length === 0) {
    summaryDiv.innerHTML = "<p>No matches played yet.</p>";
    return;
  }

  // array method - reduce
  const wins = played.reduce(function (count, m) {
    return m.ourScore > m.theirScore ? count + 1 : count;
  }, 0);

  const losses = played.reduce(function (count, m) {
    return m.ourScore < m.theirScore ? count + 1 : count;
  }, 0);

  const draws = played.length - wins - losses;

  // arrow function
  const getWinRate = (w, total) => Math.round((w / total) * 100);

  summaryDiv.innerHTML =
    "<p>Played: <b>" + played.length + "</b></p>" +
    "<p>Wins: <b>" + wins + "</b></p>" +
    "<p>Losses: <b>" + losses + "</b></p>" +
    "<p>Draws: <b>" + draws + "</b></p>" +
    "<p>Win Rate: <b>" + getWinRate(wins, played.length) + "%</b></p>";
}


// =====================
// TOAST - DOM + setTimeout
// =====================
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.innerHTML = "<b>" + message + "</b>";

  setTimeout(function () {
    toast.innerHTML = "";
  }, 2500);
}


// =====================
// EVENT LISTENERS
// =====================
document.addEventListener("DOMContentLoaded", function () {

  // addEventListener - Enter key
  const nameInput = document.getElementById("playerName");
  nameInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      addPlayer();
    }
  });

  // addEventListener - live search while typing
  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("keyup", function () {
    searchPlayers();
  });

});


// =====================
// START APP
// =====================
initApp();
