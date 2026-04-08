export function scan() {
  const found = [];
  document.querySelectorAll("*").forEach(function (element) {
    element.classList.forEach(function (className) {
      if (className.startsWith("chai-")) {
        found.push(
          { 
            element: element, 
            className: className 
          }
        );
      }
    });
  });

  return found;
}
