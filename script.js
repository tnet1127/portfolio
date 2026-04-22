document.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", function (e) {
    if (this.href.includes(window.location.origin)) {
      e.preventDefault();
      document.body.classList.add("fade-out");

      setTimeout(() => {
        window.location = this.href;
      }, 300);
    }
  });
});