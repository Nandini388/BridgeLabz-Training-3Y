(function () {
  const resources = [
    { key: "users", url: "http://localhost:3004/users", selector: "#user-count" },
    { key: "orders", url: "http://localhost:3004/orders", selector: "#order-count" },
    { key: "products", url: "http://localhost:3004/products", selector: "#product-count" }
  ];

  // Promise.all starts every request at once; per-request catches let the
  // dashboard show successful counts even if one endpoint is unavailable.
  Promise.all(resources.map(function (resource) {
    return fetch(resource.url)
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then(function (records) { return { records: records }; })
      .catch(function (error) { return { error: error }; });
  })).then(function (results) {
    let hadFailure = false;
    results.forEach(function (result, index) {
      const output = document.querySelector(resources[index].selector);
      output.classList.remove("skeleton");
      if (result.error) {
        hadFailure = true;
        output.textContent = "Unavailable";
      } else {
        output.textContent = String(result.records.length);
      }
    });
    if (hadFailure) {
      document.getElementById("dashboard-warning").hidden = false;
      document.getElementById("dashboard-warning").textContent = "Some data could not be loaded.";
    }
  });
})();
