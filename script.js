import usedCars from "./usedCars.js";

const carContainer = document.getElementById("carContainer");
const searchInput = document.getElementById("searchInput");
const priceFilter = document.getElementById("priceFilter");

function displayCars(cars) {
  carContainer.innerHTML = "";

  cars.forEach(car => {
    const carCard = document.createElement("div");
    carCard.classList.add("car-card");

    carCard.innerHTML = `
      <h2>${car.year} ${car.make} ${car.model}</h2>
      <p><strong>Color:</strong> ${car.color}</p>
      <p><strong>Mileage:</strong> ${car.mileage.toLocaleString()} miles</p>
      <p><strong>Gas Mileage:</strong> ${car.gasMileage}</p>
      <p class="price">$${car.price.toLocaleString()}</p>
    `;

    carContainer.appendChild(carCard);
  });
}

function filterCars() {
  const searchText = searchInput.value.toLowerCase();
  const selectedPrice = priceFilter.value;

  let filteredCars = usedCars.filter(car => {
    const carName = `${car.make} ${car.model}`.toLowerCase();

    const matchesSearch = carName.includes(searchText);

    const matchesPrice =
      selectedPrice === "all" ||
      (selectedPrice === "under20000" && car.price < 20000) ||
      (selectedPrice === "over20000" && car.price >= 20000);

    return matchesSearch && matchesPrice;
  });

  displayCars(filteredCars);
}

searchInput.addEventListener("input", filterCars);
priceFilter.addEventListener("change", filterCars);

displayCars(usedCars);