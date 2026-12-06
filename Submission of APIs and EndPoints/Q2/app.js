(function () {
  const apiUrl = "http://localhost:3002/employees";
  const list = document.getElementById("employee-list");
  const message = document.getElementById("employee-message");

  function renderEmployee(employee) {
    const row = document.createElement("li");
    row.className = "employee-row";
    row.dataset.id = employee.id;
    const name = document.createElement("span");
    name.textContent = employee.name;
    const status = document.createElement("strong");
    status.className = "employee-status " + employee.status;
    status.textContent = employee.status;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Toggle status";
    button.addEventListener("click", function () { toggleStatus(employee, row, status); });
    row.append(name, status, button);
    return row;
  }

  function loadEmployees() {
    const request = new XMLHttpRequest();
    request.open("GET", apiUrl);
    request.onload = function () {
      if (request.status >= 200 && request.status < 300) {
        JSON.parse(request.responseText).forEach(function (employee) {
          list.appendChild(renderEmployee(employee));
        });
      } else {
        message.className = "status error";
        message.textContent = "Could not load employees.";
      }
    };
    request.onerror = function () {
      message.className = "status error";
      message.textContent = "Network error while loading employees.";
    };
    request.send();
  }

  function toggleStatus(employee, row, statusElement) {
    const oldStatus = employee.status;
    const newStatus = oldStatus === "active" ? "inactive" : "active";

    // Optimistically change the display; restore it if PATCH fails.
    employee.status = newStatus;
    statusElement.textContent = newStatus;
    statusElement.className = "employee-status " + newStatus;
    message.textContent = "";

    const request = new XMLHttpRequest();
    request.open("PATCH", apiUrl + "/" + encodeURIComponent(employee.id));
    request.setRequestHeader("Content-Type", "application/json");
    request.onload = function () {
      if (request.status < 200 || request.status >= 300) revertStatus();
    };
    request.onerror = revertStatus;

    function revertStatus() {
      employee.status = oldStatus;
      statusElement.textContent = oldStatus;
      statusElement.className = "employee-status " + oldStatus;
      message.className = "status error";
      message.textContent = "Status update failed. The previous value was restored.";
    }

    request.send(JSON.stringify({ status: newStatus }));
  }

  loadEmployees();
})();
