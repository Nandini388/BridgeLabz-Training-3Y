$(function () {
  $(".faq-question").on("click", function () {
    $(this).next(".faq-answer").stop(true, true).slideToggle(180);
  });
  $(".faq-question").hover(
    function () { $(this).css("color", "#2458c6"); },
    function () { $(this).css("color", ""); }
  );
  $(".faq-question").on("dblclick", function () {
    $(".faq-answer").stop(true, true).slideUp(180);
  });
  // focusin/focusout bubble, so handlers can be delegated from the FAQ section.
  $("#faq-list").on("focusin", ".faq-answer input", function () {
    $(this).closest(".faq-item").find(".faq-question").css("background-color", "#fff1a8");
  });
  $("#faq-list").on("focusout", ".faq-answer input", function () {
    $(this).closest(".faq-item").find(".faq-question").css("background-color", "");
  });
});
