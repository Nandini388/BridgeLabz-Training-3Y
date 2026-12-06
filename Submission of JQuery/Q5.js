$(function () {
  $(".manager-button").on("click", function () {
    const managerId = $(this).closest(".team-member").attr("data-id");
    $(".team-member").removeClass("direct-report");
    $(".team-member[data-manager='" + managerId + "']").addClass("direct-report");
  });

  // .next() displays the contact element immediately after each member name.
  $(".team-member").hover(
    function () { $(this).find(".member-name").next(".contact-info").stop(true, true).fadeIn(120); },
    function () { $(this).find(".member-name").next(".contact-info").stop(true, true).fadeOut(120); }
  );

  $(".department-button").on("click", function () {
    // .parent() reaches the department, and children() reaches its team members.
    $(this).parent().children(".member-list").children(".team-member").toggleClass("department-highlight");
  });

  $("#random-employee").on("click", function () {
    $(".team-member").removeClass("sibling-highlight");
    const employees = $(".employee");
    const chosen = employees.eq(Math.floor(Math.random() * employees.length));
    chosen.siblings(".employee").addClass("sibling-highlight");
  });

  $(".collapse-team").on("click", function () {
    // .parent() finds this department and .find() locates its nested member list.
    const card = $(this).parent();
    const list = card.find(".member-list");
    const willShow = !list.is(":visible");
    list.slideToggle(180);
    $(this).text(willShow ? "Collapse team" : "Expand team");
  });
});
