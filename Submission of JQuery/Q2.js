$(function () {
  $(".product-card").on("click", function (event) {
    if ($(event.target).closest(".favorite").length) return;
    $(this).toggleClass("highlighted");
    if ($(this).attr("data-stock") === "out") alert($(this).find("h2").text() + " is out of stock.");
  });
  $(".product-card").hover(
    function () { $(this).find(".product-details").stop(true, true).slideDown(150); },
    function () { $(this).find(".product-details").stop(true, true).slideUp(150); }
  );
  $(".favorite").on("click", function (event) {
    event.stopPropagation();
    $(this).toggleClass("selected");
    $(this).closest(".product-card").toggleClass("selected");
    $(this).text($(this).hasClass("selected") ? "★" : "☆");
  });
  // This attribute selector marks discounted products for a specific style.
  $(".product-card[data-discount='true']").attr("aria-label", "Discounted product");
});
