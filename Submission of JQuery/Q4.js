$(function () {
  const banners = $(".offer-banner");
  let currentIndex = 0;

  // Each banner can be hidden individually; the main button restores all.
  $(".hide-banner").on("click", function () { $(this).closest(".offer-banner").hide(); });
  $("#show-banners").on("click", function () { banners.show(); });
  $("#slide-up").on("click", function () { banners.stop(true, true).slideUp(300); });
  $("#slide-down").on("click", function () { banners.stop(true, true).slideDown(300); });
  $("#fade-out").on("click", function () { banners.stop(true, true).fadeOut(300); });
  $("#fade-in").on("click", function () { banners.stop(true, true).fadeIn(300); });

  // Every five seconds fade the current offer out and the next one in.
  function rotateBanner() {
    const nextIndex = (currentIndex + 1) % banners.length;
    banners.eq(currentIndex).stop(true, true).fadeOut(200, function () {
      banners.hide().eq(nextIndex).fadeIn(300);
    });
    currentIndex = nextIndex;
  }
  banners.hide().eq(currentIndex).show();
  window.setInterval(rotateBanner, 5000);
});
