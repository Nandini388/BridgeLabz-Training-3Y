$(function () {
  let postNumber = 5;
  let tagPlacement = 0;
  function createPost(title, description, featured) {
    postNumber += 1;
    const post = $("<li>").addClass("post");
    if (featured) post.addClass("featured");
    post.append($("<h2>").text(title), $("<p>").text(description), $("<div>").addClass("tags"));
    return post;
  }

  $("#add-post").on("click", function () {
    $("#post-list").append(createPost("New Blog Post " + postNumber, "Add your post summary here.", false));
  });
  $("#prepend-post").on("click", function () {
    $("#post-list").prepend(createPost("Featured Post " + postNumber, "This featured post was added first.", true));
  });
  $("#remove-post").on("click", function () { $("#post-list").children("li").last().remove(); });

  $("#add-tag").on("click", function () {
    const tagName = $("#new-tag").val().trim();
    const firstPost = $("#post-list").children("li").first();
    if (!tagName || !firstPost.length) return;
    const tag = $("<span>").addClass("post-tag").text("#" + tagName);
    // Alternate placement to demonstrate both before() and after().
    if (tagPlacement % 2 === 0) firstPost.find("h2").after(tag);
    else firstPost.find("h2").before(tag);
    tagPlacement += 1;
    $("#new-tag").val("");
  });

  $("#highlight-keyword").on("click", function () {
    const keyword = $("#keyword-search").val().trim().toLowerCase();
    $(".post").each(function () {
      const post = $(this);
      post.toggleClass("keyword-highlight", Boolean(keyword && post.text().toLowerCase().includes(keyword)));
    });
  });
});
