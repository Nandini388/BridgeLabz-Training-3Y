$(function () {
  let selectedTopic = null;

  function showMessage(message) {
    // Add a fresh status message, then discard the old one.
    $("<p>").addClass("success-message").text(message).appendTo("#subscription-message");
    $("#subscription-message .success-message").not(":last").remove();
  }

  function topicClickHandler() {
    const topic = $(this);
    selectedTopic = topic;
    const wasSubscribed = topic.hasClass("subscribed");
    topic.toggleClass("subscribed", !wasSubscribed);
    showMessage((wasSubscribed ? "Unsubscribed from " : "Subscribed to ") + topic.data("topic") + ".");
  }

  function attachTopic(topic) {
    topic.on("click", topicClickHandler);
    topic.on("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        topicClickHandler.call(this);
      }
    });
  }

  $("#topic-list .topic").each(function () { attachTopic($(this)); });

  $("#add-topic").on("click", function () {
    const name = $("#new-topic").val().trim();
    if (!name) return;
    const exists = $("#topic-list .topic").filter(function () {
      return $(this).data("topic").toLowerCase() === name.toLowerCase();
    }).length;
    if (exists) { showMessage("That topic already exists."); return; }

    const topic = $("<li>").addClass("topic").attr("tabindex", "0").attr("data-topic", name).text(name);
    $("#topic-list").append(topic);
    attachTopic(topic); // New items get the same behavior after insertion.
    $("#new-topic").val("").focus();
    showMessage("Added topic: " + name + ".");
  });

  $("#remove-topic").on("click", function () {
    if (!selectedTopic || !selectedTopic.length) { showMessage("Select a topic first."); return; }
    const name = selectedTopic.data("topic");
    // Detach handlers from this specific item before removing the subscription.
    selectedTopic.off("click", topicClickHandler).off("keydown");
    selectedTopic.remove();
    selectedTopic = null;
    showMessage("Removed topic: " + name + ".");
  });
});
