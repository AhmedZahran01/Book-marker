const siteName = document.getElementById("siteName");
const siteUrl = document.getElementById("siteUrl");
const addBtn = document.getElementById("addBtn");
const tableBody = document.getElementById("tableBody");
const errorMsg = document.getElementById("errorMsg");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

displayBookmarks();

addBtn.addEventListener("click", function () {
    const name = siteName.value.trim();
    const url = siteUrl.value.trim();

    if (!name || !url) {
        showError("Please fill all fields!");
        return;
    }

    if (name.length < 3) {
        showError("❌ Name should be greater than 3 Characters");
        return;
    }
    if (!isValidUrl(url)) {
        showError("❌ Please enter a valid URL (must start with http or https)");
        return;
    }

    if (bookmarks.some(b => b.name.toLowerCase() === name.toLowerCase())) {
        showError("⚠️ Bookmark name already exists!");
        return;
    }

    bookmarks.push({ name, url });
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    displayBookmarks();
    clearInputs();
    hideError();
});

function displayBookmarks() {
    tableBody.innerHTML = bookmarks.map((b, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${b.name}</td>
      <td><button class="visit-btn" onclick="visitSite('${b.url}')">Visit</button></td>
      <td><button class="delete-btn" onclick="deleteBookmark(${i})">Delete</button></td>
    </tr>
  `).join("");
}

function visitSite(url) {
    window.open(url, "_blank");
}

function deleteBookmark(index) {
    bookmarks.splice(index, 1);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    displayBookmarks();
}

function isValidUrl(url) {
    const pattern = /^(https?:\/\/)[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;
    return pattern.test(url);
}


function clearInputs() {
    siteName.value = "";
    siteUrl.value = "";
}

function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.style.display = "block";
}

function hideError() {
    errorMsg.style.display = "none";
}
