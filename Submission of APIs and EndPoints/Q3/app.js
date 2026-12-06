$(function () {
  const apiUrl = "http://localhost:3003/tasks";

  function loadTasks() {
    const selectedFilter = $("#task-filter").val();
    const query = {};
    if (selectedFilter === "completed") query.completed = true;
    else if (selectedFilter !== "all") query.priority = selectedFilter;

    $("#task-message").removeClass("error").text("Loading tasks…");
    $.ajax({ url: apiUrl, method: "GET", data: query, dataType: "json" })
      .done(function (tasks) {
        const list = $("#task-list").empty();
        tasks.forEach(function (task) {
          const row = $("<li>").addClass("task-row");
          const label = $("<label>");
          const checkbox = $("<input>", { type: "checkbox", checked: task.completed });
          const title = $("<span>").text(task.title);
          if (task.completed) title.addClass("task-completed");
          label.append(checkbox, " ", title, " — " + task.priority + " priority");
          row.append(label);
          checkbox.on("change", function () {
            const oldValue = task.completed;
            const newValue = this.checked;
            task.completed = newValue;
            title.toggleClass("task-completed", newValue);

            // PATCH persists the checkbox change; revert the control if it fails.
            $.ajax({
              url: apiUrl + "/" + encodeURIComponent(task.id),
              method: "PATCH",
              contentType: "application/json",
              data: JSON.stringify({ completed: newValue })
            }).done(loadTasks).fail(function () {
              task.completed = oldValue;
              checkbox.prop("checked", oldValue);
              title.toggleClass("task-completed", oldValue);
              $("#task-message").addClass("error").text("Could not update task.");
            });
          });
          list.append(row);
        });
        $("#task-message").text(tasks.length ? "" : "No tasks found.");
      })
      .fail(function () {
        $("#task-message").addClass("error").text("Could not load tasks. Check JSON Server on port 3003.");
      });
  }

  $("#task-filter").on("change", loadTasks);
  loadTasks();
});
