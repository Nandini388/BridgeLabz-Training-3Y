(function () {
  const endpoint = "http://localhost:3005/timetable";
  const daySelect = document.getElementById("day-select");
  const message = document.getElementById("timetable-message");
  const results = document.getElementById("timetable-results");

  function loadTimetable() {
    const day = daySelect.value;
    message.textContent = "Loading classes…";
    results.replaceChildren();
    fetch(endpoint + "?day=" + encodeURIComponent(day))
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then(function (classes) {
        message.textContent = "";
        if (!classes.length) { message.textContent = "No classes today."; return; }
        const table = document.createElement("table");
        table.innerHTML = "<thead><tr><th>Subject</th><th>Faculty</th><th>Time</th></tr></thead>";
        const body = document.createElement("tbody");
        classes.forEach(function (classItem) {
          const row = document.createElement("tr");
          [classItem.subject, classItem.faculty, classItem.time].forEach(function (value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
          });
          body.appendChild(row);
        });
        table.appendChild(body);
        results.appendChild(table);
      })
      .catch(function () {
        message.className = "status error";
        message.textContent = "Could not load the timetable. Check JSON Server on port 3005.";
      });
  }

  daySelect.addEventListener("change", loadTimetable);
  loadTimetable();
})();
