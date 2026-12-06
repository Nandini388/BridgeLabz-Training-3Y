$(function () {
  const courses = $(".course");
  function filterCourses() {
    const query = $("#course-search").val().trim().toLowerCase();
    let matches = 0;
    courses.each(function () {
      const course = $(this);
      const title = course.find(".course-title");
      const isMatch = course.text().toLowerCase().includes(query);
      course.toggle(isMatch);
      title.css("background-color", isMatch && query ? "#fff1a8" : "");
      if (isMatch) matches += 1;
    });
    $("#course-count").text(matches + " course(s) found");
  }

  // keyup filters rows immediately and .css() highlights matching titles.
  $("#course-search").on("keyup", filterCourses);
  $("#clear-course-search").on("click", function () {
    $("#course-search").val("");
    filterCourses();
    $("#course-search").focus();
  });
  filterCourses();
});
