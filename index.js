document.addEventListener("DOMContentLoaded", function() {
  "use strict";

  var navItems = document.querySelectorAll(".nav-wrapper > ul > li");

  navItems.forEach(function(item) {
    item.addEventListener("click", function() {
      navItems.forEach(function(navItem) {
        navItem.classList.remove("active");
      });
      item.classList.add("active");
    });
  });
});