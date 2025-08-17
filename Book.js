// Vehicle data
const vehicles = [
  {
    id: 1,
    name: "Toyota Camry 2023",
    type: "car",
    location: "Downtown",
    price: 45,
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=300&h=200&fit=crop",
    features: ["AC", "GPS", "Bluetooth", "Automatic"],
    available: true,
    year: 2023,
    fuel: "Petrol",
    seats: 5,
  },
  {
    id: 2,
    name: "Honda Activa 6G",
    type: "bike",
    location: "City Center",
    price: 15,
    rating: 4.6,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop",
    features: ["Helmet", "Storage", "Electric Start"],
    available: true,
    year: 2023,
    fuel: "Petrol",
    seats: 2,
  },
  {
    id: 3,
    name: "Ford Transit Van",
    type: "van",
    location: "Industrial Area",
    price: 80,
    rating: 4.7,
    reviews: 56,
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300&h=200&fit=crop",
    features: ["Large Space", "Loading Ramp", "GPS"],
    available: false,
    year: 2022,
    fuel: "Diesel",
    seats: 3,
  },
  {
    id: 4,
    name: "Tempo Traveller 12-Seater",
    type: "tempo",
    location: "Airport",
    price: 120,
    rating: 4.9,
    reviews: 78,
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=300&h=200&fit=crop",
    features: ["AC", "12 Seats", "Luggage Space", "GPS"],
    available: true,
    year: 2023,
    fuel: "Diesel",
    seats: 12,
  },
  {
    id: 5,
    name: "BMW X3 2022",
    type: "car",
    location: "Uptown",
    price: 85,
    rating: 4.9,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=300&h=200&fit=crop",
    features: ["Luxury", "GPS", "Premium Sound", "Sunroof"],
    available: true,
    year: 2022,
    fuel: "Petrol",
    seats: 5,
  },
  {
    id: 6,
    name: "Royal Enfield Classic",
    type: "bike",
    location: "Old Town",
    price: 25,
    rating: 4.5,
    reviews: 92,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop",
    features: ["Helmet", "Classic Style", "Manual"],
    available: true,
    year: 2023,
    fuel: "Petrol",
    seats: 2,
  },
  {
    id: 7,
    name: "Maruti Swift 2023",
    type: "car",
    location: "Suburb",
    price: 35,
    rating: 4.4,
    reviews: 203,
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=300&h=200&fit=crop",
    features: ["AC", "Music System", "Power Steering"],
    available: true,
    year: 2023,
    fuel: "Petrol",
    seats: 5,
  },
  {
    id: 8,
    name: "Mahindra Bolero",
    type: "van",
    location: "Highway",
    price: 60,
    rating: 4.3,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300&h=200&fit=crop",
    features: ["7 Seater", "4WD", "AC"],
    available: true,
    year: 2022,
    fuel: "Diesel",
    seats: 7,
  },
]

let filteredVehicles = [...vehicles]
let currentView = "grid"

// DOM elements
const searchInput = document.getElementById("search-input")
const typeFilter = document.getElementById("type-filter")
const priceFilter = document.getElementById("price-filter")
const sortFilter = document.getElementById("sort-filter")
const gridViewBtn = document.getElementById("grid-view")
const listViewBtn = document.getElementById("list-view")
const vehicleGrid = document.getElementById("vehicle-grid")
const resultsCount = document.getElementById("results-count")
const emptyState = document.getElementById("empty-state")
const loadingState = document.getElementById("loading-state")

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
  showLoading()

  // Simulate loading delay
  setTimeout(() => {
    hideLoading()
    checkURLParams()
    renderVehicles()
    setupEventListeners()
  }, 1000)
})

// Check URL parameters for category filter
function checkURLParams() {
  const urlParams = new URLSearchParams(window.location.search)
  const category = urlParams.get("category")

  if (category) {
    const categoryMap = {
      cars: "car",
      bikes: "bike",
      vans: "van",
      tempo: "tempo",
    }

    const filterValue = categoryMap[category]
    if (filterValue && typeFilter) {
      typeFilter.value = filterValue
      handleFilter()
    }
  }
}

// Show/hide loading state
function showLoading() {
  if (loadingState) loadingState.style.display = "block"
  if (vehicleGrid) vehicleGrid.style.display = "none"
  if (emptyState) emptyState.classList.add("hidden")
}

function hideLoading() {
  if (loadingState) loadingState.style.display = "none"
}

// Event listeners
function setupEventListeners() {
  if (searchInput) {
    searchInput.addEventListener("input", debounce(handleSearch, 300))
  }

  if (typeFilter) {
    typeFilter.addEventListener("change", handleFilter)
  }

  if (priceFilter) {
    priceFilter.addEventListener("change", handleFilter)
  }

  if (sortFilter) {
    sortFilter.addEventListener("change", handleSort)
  }

  if (gridViewBtn) {
    gridViewBtn.addEventListener("click", () => setView("grid"))
  }

  if (listViewBtn) {
    listViewBtn.addEventListener("click", () => setView("list"))
  }
}

// Search functionality
function handleSearch() {
  const searchTerm = searchInput.value.toLowerCase()
  filteredVehicles = vehicles.filter(
    (vehicle) =>
      vehicle.name.toLowerCase().includes(searchTerm) ||
      vehicle.location.toLowerCase().includes(searchTerm) ||
      vehicle.features.some((feature) => feature.toLowerCase().includes(searchTerm)),
  )
  applyFiltersAndSort()
}

// Filter functionality
function handleFilter() {
  let filtered = [...vehicles]

  // Apply type filter
  const selectedType = typeFilter ? typeFilter.value : "all"
  if (selectedType !== "all") {
    filtered = filtered.filter((vehicle) => vehicle.type === selectedType)
  }

  // Apply price filter
  const selectedPrice = priceFilter ? priceFilter.value : "all"
  if (selectedPrice !== "all") {
    const [min, max] = selectedPrice.split("-").map((p) => p.replace("+", ""))
    filtered = filtered.filter((vehicle) => {
      if (max) {
        return vehicle.price >= Number.parseInt(min) && vehicle.price <= Number.parseInt(max)
      } else {
        return vehicle.price >= Number.parseInt(min)
      }
    })
  }

  // Apply search if there's a search term
  const searchTerm = searchInput ? searchInput.value.toLowerCase() : ""
  if (searchTerm) {
    filtered = filtered.filter(
      (vehicle) =>
        vehicle.name.toLowerCase().includes(searchTerm) ||
        vehicle.location.toLowerCase().includes(searchTerm) ||
        vehicle.features.some((feature) => feature.toLowerCase().includes(searchTerm)),
    )
  }

  filteredVehicles = filtered
  applyFiltersAndSort()
}

// Sort functionality
function handleSort() {
  const sortBy = sortFilter ? sortFilter.value : "price-low"

  filteredVehicles.sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "newest":
        return b.year - a.year
      default:
        return 0
    }
  })

  renderVehicles()
}

// Apply all filters and sorting
function applyFiltersAndSort() {
  handleSort()
}

// View toggle
function setView(view) {
  currentView = view

  if (gridViewBtn && listViewBtn) {
    if (view === "grid") {
      gridViewBtn.classList.remove("btn-outline")
      gridViewBtn.classList.add("btn-primary")
      listViewBtn.classList.remove("btn-primary")
      listViewBtn.classList.add("btn-outline")
      vehicleGrid.className = "vehicle-grid"
    } else {
      listViewBtn.classList.remove("btn-outline")
      listViewBtn.classList.add("btn-primary")
      gridViewBtn.classList.remove("btn-primary")
      gridViewBtn.classList.add("btn-outline")
      vehicleGrid.className = "vehicle-list"
    }
  }

  renderVehicles()
}

// Get vehicle icon
function getVehicleIcon(type) {
  switch (type) {
    case "car":
      return "fas fa-car"
    case "bike":
      return "fas fa-motorcycle"
    case "van":
      return "fas fa-truck"
    case "tempo":
      return "fas fa-users"
    default:
      return "fas fa-car"
  }
}

// Render vehicles
function renderVehicles() {
  if (!vehicleGrid || !resultsCount) return

  // Update results count
  resultsCount.textContent = `${filteredVehicles.length} vehicle${filteredVehicles.length !== 1 ? "s" : ""} found`

  // Show/hide empty state
  if (filteredVehicles.length === 0) {
    vehicleGrid.style.display = "none"
    if (emptyState) emptyState.classList.remove("hidden")
    return
  } else {
    vehicleGrid.style.display = currentView === "grid" ? "grid" : "block"
    if (emptyState) emptyState.classList.add("hidden")
  }

  // Render vehicle cards
  vehicleGrid.innerHTML = filteredVehicles
    .map((vehicle) => {
      const iconClass = getVehicleIcon(vehicle.type)
      const availabilityBadge = vehicle.available
        ? '<span class="badge badge-success">Available</span>'
        : '<span class="badge badge-secondary">Booked</span>'

      const stars = Array(5)
        .fill(0)
        .map((_, i) =>
          i < Math.floor(vehicle.rating)
            ? '<i class="fas fa-star" style="color: #fbbf24;"></i>'
            : '<i class="far fa-star" style="color: #fbbf24;"></i>',
        )
        .join("")

      const features = vehicle.features
        .slice(0, 3)
        .map((feature) => `<span class="badge">${feature}</span>`)
        .join("")

      if (currentView === "grid") {
        return `
          <div class="vehicle-card ${!vehicle.available ? "opacity-75" : ""}">
            <div style="position: relative;">
              <img src="${vehicle.image}" alt="${vehicle.name}" class="vehicle-image" loading="lazy">
              ${
                !vehicle.available
                  ? `
                <div style="position: absolute; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; color: white; font-weight: 600;">
                  Not Available
                </div>
              `
                  : ""
              }
            </div>
            <div class="vehicle-info">
              <div style="display: flex; align-items: start; justify-content: space-between; margin-bottom: 0.5rem;">
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                  <i class="${iconClass}" style="color: #000000;"></i>
                  <h3 class="vehicle-name">${vehicle.name}</h3>
                </div>
                ${availabilityBadge}
              </div>
              
              <div class="vehicle-location">
                <i class="fas fa-map-marker-alt"></i>
                <span>${vehicle.location}</span>
              </div>
              
              <div class="vehicle-rating">
                ${stars}
                <span style="font-weight: 500;">${vehicle.rating}</span>
                <span style="color: #6b7280;">(${vehicle.reviews} reviews)</span>
              </div>
              
              <div style="display: flex; flex-wrap: gap: 0.25rem; margin-bottom: 1rem;">
                ${features}
                ${vehicle.features.length > 3 ? `<span class="badge">+${vehicle.features.length - 3} more</span>` : ""}
              </div>
              
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <div>
                  <span class="vehicle-price">$${vehicle.price}</span>
                  <span class="price-period">/day</span>
                </div>
                <button class="btn ${vehicle.available ? "btn-primary" : "btn-outline"}" 
                        onclick="viewVehicleDetails(${vehicle.id})"
                        ${!vehicle.available ? 'disabled style="opacity: 0.5;"' : ""}>
                  ${vehicle.available ? "View Details" : "Unavailable"}
                </button>
              </div>
            </div>
          </div>
        `
      } else {
        return `
          <div class="vehicle-card" style="display: flex; gap: 1.5rem; padding: 1.5rem; ${!vehicle.available ? "opacity: 0.75;" : ""}">
            <div style="width: 16rem; flex-shrink: 0;">
              <div style="position: relative;">
                <img src="${vehicle.image}" alt="${vehicle.name}" 
                     style="width: 100%; height: 10rem; object-fit: cover; border-radius: 0.5rem;" loading="lazy">
                ${
                  !vehicle.available
                    ? `
                  <div style="position: absolute; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; color: white; font-weight: 600; border-radius: 0.5rem;">
                    Not Available
                  </div>
                `
                    : ""
                }
              </div>
            </div>
            
            <div style="flex: 1;">
              <div style="display: flex; align-items: start; justify-content: space-between; margin-bottom: 0.5rem;">
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                  <i class="${iconClass}" style="color: #000000;"></i>
                  <h3 class="vehicle-name">${vehicle.name}</h3>
                </div>
                ${availabilityBadge}
              </div>
              
              <div class="vehicle-location">
                <i class="fas fa-map-marker-alt"></i>
                <span>${vehicle.location}</span>
              </div>
              
              <div class="vehicle-rating">
                ${stars}
                <span style="font-weight: 500;">${vehicle.rating}</span>
                <span style="color: #6b7280;">(${vehicle.reviews} reviews)</span>
              </div>
              
              <div style="display: flex; flex-wrap: gap: 0.25rem; margin-bottom: 1rem;">
                ${features}
                ${vehicle.features.length > 3 ? `<span class="badge">+${vehicle.features.length - 3} more</span>` : ""}
              </div>
              
              <div style="display: flex; align-items: center; justify-content: space-between;">
                <div>
                  <span class="vehicle-price">$${vehicle.price}</span>
                  <span class="price-period">/day</span>
                </div>
                <button class="btn ${vehicle.available ? "btn-primary" : "btn-outline"}" 
                        onclick="viewVehicleDetails(${vehicle.id})"
                        ${!vehicle.available ? 'disabled style="opacity: 0.5;"' : ""}>
                  ${vehicle.available ? "View Details" : "Unavailable"}
                </button>
              </div>
            </div>
          </div>
        `
      }
    })
    .join("")
}

// View vehicle details
function viewVehicleDetails(vehicleId) {
  const vehicle = vehicles.find((v) => v.id === vehicleId)
  if (vehicle) {
    // Store vehicle details in session storage for the details page
    sessionStorage.setItem("selectedVehicle", JSON.stringify(vehicle))
    window.location.href = `vehicle detils.html?id=${vehicleId}`
  }
}

// Clear filters
function clearFilters() {
  if (searchInput) searchInput.value = ""
  if (typeFilter) typeFilter.value = "all"
  if (priceFilter) priceFilter.value = "all"
  if (sortFilter) sortFilter.value = "price-low"

  filteredVehicles = [...vehicles]
  renderVehicles()

  // Clear URL parameters
  const url = new URL(window.location)
  url.searchParams.delete("category")
  window.history.replaceState({}, "", url)
}

// Debounce function
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Make functions globally available
window.clearFilters = clearFilters
window.viewVehicleDetails = viewVehicleDetails
