function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user === "admin" && pass === "1234") {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "journal.html";
  } else {
    document.getElementById("error").innerText = "Wrong username or password!";
  }
}

function displayEntries() {
  let entries = JSON.parse(localStorage.getItem("entries")) || [];
  let container = document.getElementById("entries");

  if (!container) return;

  container.innerHTML = "";

  entries.forEach(e => {
    let p = document.createElement("p");
    p.innerText = e;
    container.appendChild(p);
  });

}   
function saveEntry() {
  let entryBox = document.getElementById("entry");
  let entryText = entryBox.value.trim();

  if (entryText === "") {
    alert("Write something first!");
    return;
  }

  let entries = JSON.parse(localStorage.getItem("entries")) || [];

  let newEntry = {
    text: entryText,
    date: new Date().toLocaleString() // ✅ adds date & time
  };

  entries.push(newEntry);

  localStorage.setItem("entries", JSON.stringify(entries));

  entryBox.value = "";
  displayEntries();
}

function displayEntries() {
  let container = document.getElementById("entries");

  if (!container) return;

  let entries = JSON.parse(localStorage.getItem("entries")) || [];

  container.innerHTML = "";

  entries.forEach((e, index) => {
    let div = document.createElement("div");
    div.style.border = "1px solid #ccc";
    div.style.margin = "10px";
    div.style.padding = "10px";
    div.style.background = "#fff";

    let text = document.createElement("p");
    text.innerText = e.text;

    let date = document.createElement("small");
    date.innerText = e.date;

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.style.marginTop = "5px";
    delBtn.onclick = function() {
      deleteEntry(index);
    };

    div.appendChild(text);
    div.appendChild(date);
    div.appendChild(document.createElement("br"));
    div.appendChild(delBtn);

    container.appendChild(div);

    div.style.transition = "0.3s";
    div.style.transform = "scale(0.98)";
    setTimeout(() => {
    div.style.transform = "scale(1)";
    }, 50);
  });
}

window.onload = function() {
  displayEntries();
};

function deleteEntry(index) {
  let entries = JSON.parse(localStorage.getItem("entries")) || [];

  entries.splice(index, 1); // remove selected entry

  localStorage.setItem("entries", JSON.stringify(entries));

  displayEntries();
}
