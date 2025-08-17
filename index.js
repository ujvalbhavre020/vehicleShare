// Global variables
let currentUser = null
const imageLoadingStates = new Map()
let lazyLoadObserver = null

// Initialize the application
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
  setupEventListeners()
  checkUserSession()
  setupImageHandling()
})

// Initialize application
function initializeApp() {
  setupMobileMenu()
  setupScrollAnimations()
  setupCategoryCards()
  setupImageLazyLoading()
  setupImagePreloading()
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

  // Image error handling
  const images = document.querySelectorAll("img")
  images.forEach((img) => {
    img.addEventListener("error", handleImageError)
    img.addEventListener("load", handleImageLoad)
  })
}

// Image handling setup
function setupImageHandling() {
  // Add loading states to images
  const images = document.querySelectorAll("img")
  images.forEach((img) => {
    if (!img.complete) {
      addImageLoadingState(img)
    }
  })
}

// Setup lazy loading for images
function setupImageLazyLoading() {
  if ("IntersectionObserver" in window) {
    lazyLoadObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target
          if (img.dataset.src) {
            img.src = img.dataset.src
            img.removeAttribute("data-src")
            lazyLoadObserver.unobserve(img)
          }
        }
      })
    })

    // Observe images with data-src attribute
    const lazyImages = document.querySelectorAll("img[data-src]")
    lazyImages.forEach((img) => {
      lazyLoadObserver.observe(img)
    })
  }
}

// Preload critical images
function setupImagePreloading() {
  const criticalImages = [
    "/images/hero-car-rental.png",
    "/images/category-cars.png",
    "/images/category-bikes.png",
    "/images/category-vans.png",
    "/images/category-tempo.png",
  ]

  criticalImages.forEach((src) => {
    const img = new Image()
    img.src = src
  })
}

// Add loading state to image
function addImageLoadingState(img) {
  const container = img.parentElement
  if (container) {
    container.style.position = "relative"

    const loader = document.createElement("div")
    loader.className = "image-loader"
    loader.innerHTML = '<i class="fas fa-spinner fa-spin"></i>'
    loader.style.cssText = `
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: #6b7280;
      font-size: 1.5rem;
      z-index: 1;
    `

    container.appendChild(loader)
    imageLoadingStates.set(img, loader)
  }
}

// Handle image load success
function handleImageLoad(e) {
  const img = e.target
  const loader = imageLoadingStates.get(img)

  if (loader) {
    loader.remove()
    imageLoadingStates.delete(img)
  }

  // Add fade-in animation
  img.style.opacity = "0"
  img.style.transition = "opacity 0.3s ease"
  setTimeout(() => {
    img.style.opacity = "1"
  }, 50)
}

// Handle image load error
function handleImageError(e) {
  const img = e.target
  const loader = imageLoadingStates.get(img)

  if (loader) {
    loader.innerHTML = '<i class="fas fa-image"></i>'
    loader.style.color = "#d1d5db"
  }

  // Set fallback image or placeholder
  img.style.backgroundColor = "#f3f4f6"
  img.style.display = "flex"
  img.style.alignItems = "center"
  img.style.justifyContent = "center"

  console.warn(`Failed to load image: ${img.src}`)
}

// Mobile menu functionality
function setupMobileMenu() {
  const mobileMenuBtn = document.getElementById("mobile-menu-icon")
  const mobileMenu = document.getElementById("mobile-menu")

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileMenu.style.display === "block"
      mobileMenu.style.display = isOpen ? "none" : "block"

      // Toggle icon with animation
      const icon = mobileMenuBtn.querySelector("i")
      if (icon) {
        icon.style.transform = "rotate(180deg)"
        setTimeout(() => {
          icon.className = isOpen ? "fas fa-bars" : "fas fa-times"
          icon.style.transform = "rotate(0deg)"
        }, 150)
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

// Category card interactions with image hover effects
function setupCategoryCards() {
  const categoryCards = document.querySelectorAll(".category-card")

  categoryCards.forEach((card) => {
    const img = card.querySelector(".category-img")

    // Add hover effects
    card.addEventListener("mouseenter", () => {
      if (img) {
        img.style.transform = "scale(1.05)"
        img.style.transition = "transform 0.3s ease"
      }
    })

    card.addEventListener("mouseleave", () => {
      if (img) {
        img.style.transform = "scale(1)"
      }
    })

    // Handle click navigation
    card.addEventListener("click", () => {
      const category = card.getAttribute("data-category")
      if (category) {
        // Add click animation
        card.style.transform = "scale(0.98)"
        setTimeout(() => {
          card.style.transform = "scale(1)"
          window.location.href = `Book vehicle.html?category=${category}`
        }, 150)
      }
    })
  })
}

// Enhanced scroll animations with image reveals
function setupScrollAnimations() {
  const animatedElements = document.querySelectorAll(".category-card, .feature-card, .testimonial-card, .step")

  function checkAnimations() {
    animatedElements.forEach((element, index) => {
      if (isElementInViewport(element) && !element.classList.contains("animated")) {
        // Stagger animations
        setTimeout(() => {
          element.style.opacity = "0"
          element.style.transform = "translateY(30px)"
          element.style.transition = "opacity 0.8s ease, transform 0.8s ease"

          setTimeout(() => {
            element.style.opacity = "1"
            element.style.transform = "translateY(0)"
            element.classList.add("animated")

            // Animate images within the element
            const images = element.querySelectorAll("img")
            images.forEach((img, imgIndex) => {
              setTimeout(() => {
                img.style.opacity = "1"
                img.style.transform = "scale(1)"
              }, imgIndex * 100)
            })
          }, 100)
        }, index * 100)
      }
    })
  }

  // Throttle scroll events for better performance
  let ticking = false
  function handleScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        checkAnimations()
        ticking = false
      })
      ticking = true
    }
  }

  window.addEventListener("scroll", handleScroll)
  checkAnimations() // Check on load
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
  button.style.opacity = "0.7"

  // Re-enable after 2 seconds (for demo purposes)
  setTimeout(() => {
    button.innerHTML = originalText
    button.disabled = false
    button.style.opacity = "1"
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

// Check if element is in viewport
function isElementInViewport(element) {
  const rect = element.getBoundingClientRect()
  const windowHeight = window.innerHeight || document.documentElement.clientHeight
  const windowWidth = window.innerWidth || document.documentElement.clientWidth

  return (
    rect.top >= -100 && // Start animation slightly before element is visible
    rect.left >= 0 &&
    rect.bottom <= windowHeight + 100 && // Continue animation slightly after element is visible
    rect.right <= windowWidth
  )
}

// Enhanced notification system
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
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  `

  switch (type) {
    case "success":
      notification.style.backgroundColor = "#10b981"
      notification.innerHTML = `<i class="fas fa-check-circle" style="margin-right: 0.5rem;"></i>${message}`
      break
    case "error":
      notification.style.backgroundColor = "#ef4444"
      notification.innerHTML = `<i class="fas fa-exclamation-circle" style="margin-right: 0.5rem;"></i>${message}`
      break
    default:
      notification.style.backgroundColor = "#3b82f6"
      notification.innerHTML = `<i class="fas fa-info-circle" style="margin-right: 0.5rem;"></i>${message}`
  }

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

// Enhanced animation helpers
function fadeIn(element, duration = 300) {
  element.style.opacity = "0"
  element.style.display = "block"
  element.style.transition = `opacity ${duration}ms ease`

  requestAnimationFrame(() => {
    element.style.opacity = "1"
  })
}

function fadeOut(element, duration = 300) {
  element.style.transition = `opacity ${duration}ms ease`
  element.style.opacity = "0"

  setTimeout(() => {
    element.style.display = "none"
  }, duration)
}

// Image utility functions
function preloadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

function createImagePlaceholder(width, height) {
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext("2d")

  // Create gradient placeholder
  const gradient = ctx.createLinearGradient(0, 0, width, height)
  gradient.addColorStop(0, "#f3f4f6")
  gradient.addColorStop(1, "#e5e7eb")

  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, width, height)

  return canvas.toDataURL()
}

// Performance monitoring
function measureImageLoadTime(img) {
  const startTime = performance.now()

  img.addEventListener("load", () => {
    const loadTime = performance.now() - startTime
    console.log(`Image loaded in ${loadTime.toFixed(2)}ms: ${img.src}`)
  })
}

// Make functions globally available
window.showNotification = showNotification
window.logout = logout
window.saveToStorage = saveToStorage
window.getFromStorage = getFromStorage
window.formatCurrency = formatCurrency
window.formatDate = formatDate
window.preloadImage = preloadImage
window.fadeIn = fadeIn
window.fadeOut = fadeOut
