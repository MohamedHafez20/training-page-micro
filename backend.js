// Header buttons Start
let submenuContainer = document.querySelectorAll(
  ".header .links .has-sub-menu"
);

submenuContainer.forEach((subContainer) => {
  let menuBtn = subContainer.querySelector(".chevron-btn");
  let subMenu = subContainer.querySelector(".mini-menu");

  menuBtn.addEventListener("click", function (event) {
    event.stopPropagation();

    const isActive = subMenu.classList.contains("active");
    let existingOverlay = document.querySelector(".overlay");

    
    if (existingOverlay) {
      document.body.removeChild(existingOverlay);
    }

    
    submenuContainer.forEach((container) => {
      const menu = container.querySelector(".mini-menu");
      if (menu) {
        menu.classList.remove("active");
      }
    });

    
    if (!isActive) {
      subMenu.classList.add("active");

     
      const overlay = document.createElement("div");
      overlay.classList.add("overlay");
      document.body.appendChild(overlay);

      
      overlay.addEventListener("click", () => {
        subMenu.classList.remove("active");
        overlay.remove();
      });
    }
  });
});

// Header buttons End
