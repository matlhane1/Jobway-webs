// JobWay - ONE master list - used by signup, profile, CV upload
var JOB_CATEGORIES = [
  "Security",
  "Cleaning",
  "General Worker",
  "Call Centre",
  "Sales",
  "Construction",
  "Engineering",
  "IT and Technology",
  "Finance and Accounting",
  "Mining",
  "Banking",
  "Insurance",
  "Hospitality and Tourism",
  "Automotive Industry",
  "Telecommunications",
  "Manufacturing",
  "Cashier",
  "Driver",
  "Warehouse",
  "Retail",
  "Admin",
  "Other"
];

function fillCategoryDropdown(selectId, firstOptionText, firstOptionValue) {
  var sel = document.getElementById(selectId);
  if (!sel) return;
  sel.innerHTML = "";
  if (firstOptionText) {
    var first = document.createElement("option");
    first.value = firstOptionValue || "";
    first.textContent = firstOptionText;
    sel.appendChild(first);
  }
  JOB_CATEGORIES.forEach(function(c) {
    var o = document.createElement("option");
    o.value = c;
    o.textContent = c;
    sel.appendChild(o);
  });
}
