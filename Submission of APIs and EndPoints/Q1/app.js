$(function () {
  const apiUrl = "http://localhost:3001/products";
  let debounceTimer;

  function searchProducts(query) {
    $("#loading").prop("hidden", false);
    $("#search-status").text("");
    $("#product-results").empty();

    $.ajax({
      url: apiUrl + "?q=" + encodeURIComponent(query),
      method: "GET",
      dataType: "json"
    }).done(function (products) {
      $("#loading").prop("hidden", true);
      if (!products.length) {
        $("#search-status").text("No products found");
        return;
      }

      products.forEach(function (product) {
        // Build cards with .text() for names so API text is not treated as HTML.
        const card = $("<article>").addClass("product-card");
        $("<img>").attr({ src: product.image, alt: product.name }).appendTo(card);
        $("<h2>").text(product.name).appendTo(card);
        $("<p>").text("$" + Number(product.price).toFixed(2)).appendTo(card);
        $("#product-results").append(card);
      });
    }).fail(function () {
      $("#loading").prop("hidden", true);
      $("#search-status").addClass("error").text("Could not load products. Check that JSON Server is running on port 3001.");
    });
  }

  // Debouncing keeps typing responsive while avoiding a request for every keystroke.
  $("#product-search").on("input", function () {
    const query = $(this).val().trim();
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(function () { searchProducts(query); }, 250);
  });

  searchProducts("");
});
