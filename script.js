let toggleBtn = document.getElementById("mode-toggle");
let pageBody = document.body;

toggleBtn.onclick = function(){
  pageBody.classList.toggle("dark-mode");
};