// Global variables
let currentUser = null

// Initialize the application
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
  setupEventListeners()
  checkUserSession()
})

// Initialize application
function initializeApp() {
  setupMobileMenu()
  setupScrollAnimations()
  setupCategoryCards()
}

// Setup event listeners
function setupEventListeners() {
  // Form submissions
  const forms = document.querySelectorAll("form")
  forms.forEach((form) => {
    form.addEventListener("submit", handleFormSubmission)
  })

  // Button loading states
  const buttons = document.querySelectorAll(".btn")
  buttons.forEach((button) => {
    if (button.type === "submit") {
      button.addEventListener("click", handleButtonLoading)
    }
  })

  // Smooth scrolling for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]')
  anchorLinks.forEach((link) => {
    link.addEventListener("click", handleSmoothScroll)
  })
}

// Mobile menu functionality
function setupMobileMenu() {
  const mobileMenuBtn = document.getElementById("mobile-menu-icon")
  const mobileMenu = document.getElementById("mobile-menu")

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileMenu.style.display === "block"
      mobileMenu.style.display = isOpen ? "none" : "block"

      // Toggle icon
      const icon = mobileMenuBtn.querySelector("i")
      if (icon) {
        icon.className = isOpen ? "fas fa-bars" : "fas fa-times"
      }
    })

    // Close mobile menu when clicking on links
    const mobileNavLinks = document.querySelectorAll(".mobile-nav-link")
    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.style.display = "none"
        const icon = mobileMenuBtn.querySelector("i")
        if (icon) {
          icon.className = "fas fa-bars"
        }
      })
    })

    // Close mobile menu when clicking outside
    document.addEventListener("click", (event) => {
      const isClickInsideMenu = mobileMenu.contains(event.target)
      const isClickOnButton = mobileMenuBtn.contains(event.target)

      if (!isClickInsideMenu && !isClickOnButton && mobileMenu.style.display === "block") {
        mobileMenu.style.display = "none"
        const icon = mobileMenuBtn.querySelector("i")
        if (icon) {
          icon.className = "fas fa-bars"
        }
      }
    })
  }
}

// Category card interactions
function setupCategoryCards() {
  const categoryCards = document.querySelectorAll(".category-card")
  categoryCards.forEach((card) => {
    card.addEventListener("click", () => {
      const category = card.getAttribute("data-category")
      if (category) {
        window.location.href = `browse.html?category=${category}`
      }
    })
  })
}

// Form submission handler
function handleFormSubmission(e) {
  e.preventDefault()

  const form = e.target
  const inputs = form.querySelectorAll("input[required]")
  let isValid = true

  // Validate required fields
  inputs.forEach((input) => {
    if (!input.value.trim()) {
      isValid = false
      input.style.borderColor = "#dc2626"
      input.style.boxShadow = "0 0 0 3px rgba(220, 38, 38, 0.1)"
    } else {
      input.style.borderColor = "#d1d5db"
      input.style.boxShadow = "none"
    }
  })

  if (isValid) {
    showNotification("Form submitted successfully!", "success")
  } else {
    showNotification("Please fill in all required fields.", "error")
  }
}

// Button loading state handler
function handleButtonLoading(e) {
  const button = e.target
  const originalText = button.innerHTML

  button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...'
  button.disabled = true

  // Re-enable after 2 seconds (for demo purposes)
  setTimeout(() => {
    button.innerHTML = originalText
    button.disabled = false
  }, 2000)
}

// Smooth scrolling handler
function handleSmoothScroll(e) {
  e.preventDefault()
  const targetId = e.target.getAttribute("href").substring(1)
  const targetElement = document.getElementById(targetId)

  if (targetElement) {
    targetElement.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
}

// Scroll animations
function setupScrollAnimations() {
  const animatedElements = document.querySelectorAll(".category-card, .feature-card, .testimonial-card, .step")

  function checkAnimations() {
    animatedElements.forEach((element) => {
      if (isElementInViewport(element) && !element.classList.contains("animated")) {
        element.style.opacity = "0"
        element.style.transform = "translateY(20px)"
        element.style.transition = "opacity 0.6s ease, transform 0.6s ease"

        setTimeout(() => {
          element.style.opacity = "1"
          element.style.transform = "translateY(0)"
          element.classList.add("animated")
        }, 100)
      }
    })
  }

  window.addEventListener("scroll", checkAnimations)
  checkAnimations() // Check on load
}

// Check if element is in viewport
function isElementInViewport(element) {
  const rect = element.getBoundingClientRect()
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  )
}

// Notification system
function showNotification(message, type = "info") {
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    border-radius: 0.5rem;
    color: white;
    font-weight: 500;
    z-index: 9999;
    transform: translateX(100%);
    transition: transform 0.3s ease;
    max-width: 300px;
  `

  switch (type) {
    case "success":
      notification.style.backgroundColor = "#10b981"
      break
    case "error":
      notification.style.backgroundColor = "#ef4444"
      break
    default:
      notification.style.backgroundColor = "#3b82f6"
  }

  notification.textContent = message
  document.body.appendChild(notification)

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = "translateX(100%)"
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification)
      }
    }, 300)
  }, 3000)
}

// User session management
function checkUserSession() {
  const user = getFromStorage("user")
  if (user) {
    currentUser = user
    updateUIForLoggedInUser(user)
  }
}

function updateUIForLoggedInUser(user) {
  // Update navigation
  const authButtons = document.querySelector(".nav-auth")
  if (authButtons) {
    authButtons.innerHTML = `
      <a href="dashboard.html" class="btn btn-ghost">
        <i class="fas fa-user"></i>
        ${user.firstName || user.name || "Dashboard"}
      </a>
      <button class="btn btn-outline" onclick="logout()">Logout</button>
    `
  }

  // Update mobile navigation
  const mobileAuth = document.querySelector(".mobile-auth")
  if (mobileAuth) {
    mobileAuth.innerHTML = `
      <a href="dashboard.html" class="mobile-nav-link">Dashboard</a>
      <a href="#" class="mobile-nav-link" onclick="logout()">Logout</a>
    `
  }
}

// Logout function
function logout() {
  localStorage.removeItem("user")
  currentUser = null
  showNotification("Logged out successfully!", "success")

  setTimeout(() => {
    window.location.href = "index.html"
  }, 1000)
}

// Local storage helpers
function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (error) {
    console.error("Error saving to localStorage:", error)
  }
}

function getFromStorage(key) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : null
  } catch (error) {
    console.error("Error reading from localStorage:", error)
    return null
  }
}

// Utility functions
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount)
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date))
}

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

// Animation helpers
function fadeIn(element, duration = 300) {
  element.style.opacity = "0"
  element.style.display = "block"

  let start = null
  function animate(timestamp) {
    if (!start) start = timestamp
    const progress = timestamp - start

    element.style.opacity = Math.min(progress / duration, 1)

    if (progress < duration) {
      requestAnimationFrame(animate)
    }
  }

  requestAnimationFrame(animate)
}

function fadeOut(element, duration = 300) {
  let start = null
  function animate(timestamp) {
    if (!start) start = timestamp
    const progress = timestamp - start

    element.style.opacity = Math.max(1 - progress / duration, 0)

    if (progress < duration) {
      requestAnimationFrame(animate)
    } else {
      element.style.display = "none"
    }
  }

  requestAnimationFrame(animate)
}

// Make functions globally available
window.showNotification = showNotification
window.logout = logout
window.saveToStorage = saveToStorage
window.getFromStorage = getFromStorage
window.formatCurrency = formatCurrency
window.formatDate = formatDate
