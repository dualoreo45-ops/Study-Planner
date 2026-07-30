window.addEventListener("load", () => {
  const fills = document.querySelectorAll(".fill");
  fills.forEach((fill) => {
    const percent = fill.getAttribute("data-percent");
    requestAnimationFrame(() => {
      fill.style.width = `${percent}%`;
    });
  });
});