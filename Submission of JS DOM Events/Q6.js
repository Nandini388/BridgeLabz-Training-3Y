(() => {
  const search = document.querySelector("#student-search");
  const rows = [...document.querySelectorAll("#student-rows tr")];
  const noResults = document.querySelector("#no-students");

  search.addEventListener("input", () => {
    const query = search.value.trim().toLocaleLowerCase();
    let visibleCount = 0;
    rows.forEach((row) => {
      const matches = row.textContent.toLocaleLowerCase().includes(query);
      row.hidden = !matches;
      if (matches) visibleCount += 1;
    });
    noResults.hidden = visibleCount !== 0;
  });
})();
