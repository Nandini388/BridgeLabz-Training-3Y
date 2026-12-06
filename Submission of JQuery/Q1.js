$(function () {
  const hour = new Date().getHours();
  let greeting = "Good evening";
  if (hour < 12) greeting = "Good morning";
  else if (hour < 18) greeting = "Good afternoon";
  $("#greeting").text(greeting + ", welcome!");

  const quotes = ["Keep learning and keep growing.", "Small steps create big progress.", "You can do more than you think."];
  let quoteIndex = 0;
  $("#change-greeting").on("click", function () {
    $("#greeting").text(quotes[quoteIndex]);
    quoteIndex = (quoteIndex + 1) % quotes.length;
  });
  $("#toggle-welcome").on("click", function () {
    const message = $("#welcome-message");
    message.toggle();
    $(this).text(message.is(":visible") ? "Hide Welcome Message" : "Show Welcome Message");
  });
  // Clicking the greeting shows its current text in an alert.
  $("#greeting").on("click", function () { alert($(this).text()); });
});
