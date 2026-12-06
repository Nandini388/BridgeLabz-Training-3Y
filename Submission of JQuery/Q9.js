(function () {
  const jq1 = window.jQueryVersionOne;
  const jq2 = window.jQueryVersionTwo;
  if (!jq1 || !jq2) { console.error("Both jQuery versions must load before Q9.js."); return; }

  // Version 1 rotates one visible carousel item and marks it active.
  let activeIndex = 0;
  const widgets = jq1("#widget-carousel .widget");
  function activateWidget(index) {
    widgets.removeClass("active").hide().eq(index).addClass("active").show();
  }
  activateWidget(activeIndex);
  window.setInterval(function () {
    activeIndex = (activeIndex + 1) % widgets.length;
    activateWidget(activeIndex);
  }, 2500);
  widgets.on("click", function () {
    activeIndex = widgets.index(this);
    activateWidget(activeIndex);
  });

  // Version 2 owns notification modal events.
  const modal = jq2("#notification-modal");
  jq2("#show-notification").on("click", function () { modal.css("display", "grid").hide().fadeIn(180); });
  jq2("#close-notification").on("click", function () { modal.fadeOut(180); });
  modal.on("click", function (event) { if (event.target === this) modal.fadeOut(180); });

  // Version 2 adds a tooltip beside each hovered widget button.
  jq2(".tooltip-trigger").on("mouseenter", function () {
    const button = jq2(this);
    if (!button.next(".tooltip").length) {
      jq2("<span>").addClass("tooltip").text(button.attr("data-tooltip")).insertAfter(button);
    }
    button.next(".tooltip").stop(true, true).fadeIn(100);
  }).on("mouseleave", function () {
    jq2(this).next(".tooltip").stop(true, true).fadeOut(100);
  });
})();
