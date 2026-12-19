function filterItems(cls, value) {
var items = document.getElementsByClassName(cls);
for (var i = 0; i < items.length; i++) {
if (value == "all" || items[i].dataset.type == value) {
items[i].style.display = "block";
} else {
items[i].style.display = "none";
}
}
}
document.getElementById("form").onsubmit = function (e) {
e.preventDefault();
var result = document.getElementById("result");
if (document.getElementById("name").value == "" || document.getElementById("email").value == "" || document.getElementById("subject").value == "" || document.getElementById("message").value == "") {
result.innerHTML = "Please fill in all fields.";
} else {
result.innerHTML = "Thank you. Your message is sent.";
document.getElementById("form").reset();
}
};
