// FAQ Page Functionality
document.addEventListener("DOMContentLoaded", () => {
  initializeFAQ()
})

function initializeFAQ() {
  setupFAQSearch()
  setupCategoryFilters()
  setupFAQAccordion()
  setupScrollToTop()
}

// FAQ Search Functionality
function setupFAQSearch() {
  const searchInput = document.getElementById("faq-search")
  if (!searchInput) return

  searchInput.addEventListener("input", debounce(handleFAQSearch, 300))
}

function handleFAQSearch(e) {
  const searchTerm = e.target.value.toLowerCase().trim()
  const faqItems = document.querySelectorAll(".faq-item")
  const categories = document.querySelectorAll(".faq-category")
  let hasResults = false

  if (searchTerm === "") {
    // Show all items and categories
    faqItems.forEach((item) => {
      item.style.display = "block"
    })
    categories.forEach((category) => {
      category.style.display = "block"
    })
    updateResultsCount(faqItems.length)
    return
  }

  // Search through FAQ items
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question h3").textContent.toLowerCase()
    const answer = item.querySelector(".faq-answer").textContent.toLowerCase()

    if (question.includes(searchTerm) || answer.includes(searchTerm)) {
      item.style.display = "block"
      item.parentElement.style.display = "block"
      hasResults = true

      // Highlight search terms
      highlightSearchTerm(item, searchTerm)
    } else {
      item.style.display = "none"
    }
  })

  // Hide empty categories
  categories.forEach((category) => {
    const visibleItems = category.querySelectorAll(
      '.faq-item[style*="display: block"], .faq-item:not([style*="display: none"])',
    )
    if (visibleItems.length === 0) {
      category.style.display = "none"
    }
  })

  // Show no results message
  showNoResultsMessage(!hasResults, searchTerm)

  // Update results count
  const visibleItems = document.querySelectorAll(
    '.faq-item[style*="display: block"], .faq-item:not([style*="display: none"])',
  )
  updateResultsCount(visibleItems.length)
}

function highlightSearchTerm(item, searchTerm) {
  const question = item.querySelector(".faq-question h3")
  const answer = item.querySelector(".faq-answer")

  // Remove existing highlights
  question.innerHTML = question.textContent
  answer.innerHTML = answer.textContent

  if (searchTerm.length > 2) {
    const regex = new RegExp(`(${searchTerm})`, "gi")
    question.innerHTML = question.textContent.replace(regex, "<mark>$1</mark>")
    answer.innerHTML = answer.textContent.replace(regex, "<mark>$1</mark>")
  }
}

function showNoResultsMessage(show, searchTerm) {
  let noResultsDiv = document.querySelector(".no-results-message")

  if (show && !noResultsDiv) {
    noResultsDiv = document.createElement("div")
    noResultsDiv.className = "no-results-message"
    noResultsDiv.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-search empty-icon"></i>
        <h3>No results found</h3>
        <p>We couldn't find any FAQ items matching "${searchTerm}". Try different keywords or <a href="contact.html">contact our support team</a>.</p>
      </div>
    `
    document.querySelector(".faq-container").appendChild(noResultsDiv)
  } else if (!show && noResultsDiv) {
    noResultsDiv.remove()
  }
}

function updateResultsCount(count) {
  let resultsCount = document.querySelector(".results-count")
  if (!resultsCount) {
    resultsCount = document.createElement("div")
    resultsCount.className = "results-count"
    document.querySelector(".faq-search-container").appendChild(resultsCount)
  }

  resultsCount.textContent = `${count} question${count !== 1 ? "s" : ""} found`
}

// Category Filter Functionality
function setupCategoryFilters() {
  const categoryButtons = document.querySelectorAll(".category-btn")

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.getAttribute("data-category")
      filterByCategory(category)

      // Update active button
      categoryButtons.forEach((btn) => btn.classList.remove("active"))
      button.classList.add("active")
    })
  })
}

function filterByCategory(category) {
  const categories = document.querySelectorAll(".faq-category")
  const searchInput = document.getElementById("faq-search")

  // Clear search
  if (searchInput) {
    searchInput.value = ""
  }

  // Remove no results message
  const noResultsDiv = document.querySelector(".no-results-message")
  if (noResultsDiv) {
    noResultsDiv.remove()
  }

  if (category === "all") {
    categories.forEach((cat) => {
      cat.style.display = "block"
      const items = cat.querySelectorAll(".faq-item")
      items.forEach((item) => {
        item.style.display = "block"
        // Remove highlights
        const question = item.querySelector(".faq-question h3")
        const answer = item.querySelector(".faq-answer")
        question.innerHTML = question.textContent
        answer.innerHTML = answer.textContent
      })
    })
    updateResultsCount(document.querySelectorAll(".faq-item").length)
  } else {
    let visibleCount = 0
    categories.forEach((cat) => {
      if (cat.getAttribute("data-category") === category) {
        cat.style.display = "block"
        const items = cat.querySelectorAll(".faq-item")
        items.forEach((item) => {
          item.style.display = "block"
          // Remove highlights
          const question = item.querySelector(".faq-question h3")
          const answer = item.querySelector(".faq-answer")
          question.innerHTML = question.textContent
          answer.innerHTML = answer.textContent
        })
        visibleCount += items.length
      } else {
        cat.style.display = "none"
      }
    })
    updateResultsCount(visibleCount)
  }
}

// FAQ Accordion Functionality
function setupFAQAccordion() {
  const faqQuestions = document.querySelectorAll(".faq-question")

  faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
      const faqItem = question.parentElement
      const answer = faqItem.querySelector(".faq-answer")
      const icon = question.querySelector("i")

      // Toggle active state
      const isActive = faqItem.classList.contains("active")

      if (isActive) {
        // Close this item
        faqItem.classList.remove("active")
        answer.style.maxHeight = null
        icon.style.transform = "rotate(0deg)"
      } else {
        // Close all other items in the same category (optional)
        const category = faqItem.closest(".faq-category")
        const otherItems = category.querySelectorAll(".faq-item.active")
        otherItems.forEach((item) => {
          item.classList.remove("active")
          item.querySelector(".faq-answer").style.maxHeight = null
          item.querySelector(".faq-question i").style.transform = "rotate(0deg)"
        })

        // Open this item
        faqItem.classList.add("active")
        answer.style.maxHeight = answer.scrollHeight + "px"
        icon.style.transform = "rotate(180deg)"
      }
    })
  })
}

// Scroll to Top Functionality
function setupScrollToTop() {
  // Create scroll to top button
  const scrollButton = document.createElement("button")
  scrollButton.className = "scroll-to-top"
  scrollButton.innerHTML = '<i class="fas fa-chevron-up"></i>'
  scrollButton.setAttribute("aria-label", "Scroll to top")
  document.body.appendChild(scrollButton)

  // Show/hide button based on scroll position
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      scrollButton.classList.add("visible")
    } else {
      scrollButton.classList.remove("visible")
    }
  })

  // Scroll to top when clicked
  scrollButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  })
}

// Live Chat Function (placeholder)
function startLiveChat() {
  console.log("Live chat feature coming soon! Please contact us via email or phone for immediate assistance.")
}

// Utility function for debouncing search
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

// Add FAQ-specific styles
const faqStyles = `
  .faq-search-section {
    background: #f0f9ff;
    padding: 2rem 0;
  }
  
  .faq-search-container {
    max-width: 600px;
    margin: 0 auto;
  }
  
  .faq-categories-section {
    background: #ffffff;
    padding: 1.5rem 0;
    border-bottom: 1px solid #e5e7eb;
  }
  
  .faq-categories {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    justify-content: center;
  }
  
  .category-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1rem;
    background: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 0.375rem;
    color: #6b7280;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    text-decoration: none;
  }
  
  .category-btn:hover {
    background: #f3f4f6;
    color: #000000;
  }
  
  .category-btn.active {
    background: #000000;
    color: #ffffff;
    border-color: #000000;
  }
  
  .faq-container {
    max-width: 800px;
    margin: 0 auto;
  }
  
  .faq-category {
    margin-bottom: 3rem;
  }
  
  .category-title {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 1.5rem;
    font-weight: 600;
    color: #000000;
    margin-bottom: 1.5rem;
    padding-bottom: 0.75rem;
    border-bottom: 2px solid #e5e7eb;
  }
  
  .category-title i {
    color: #000000;
  }
  
  .faq-item {
    background: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 0.5rem;
    margin-bottom: 1rem;
    overflow: hidden;
    transition: all 0.3s ease;
  }
  
  .faq-item:hover {
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  }
  
  .faq-question {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.25rem;
    cursor: pointer;
    transition: background-color 0.3s ease;
  }
  
  .faq-question:hover {
    background: #f9fafb;
  }
  
  .faq-question h3 {
    font-size: 1.125rem;
    font-weight: 600;
    color: #000000;
    margin: 0;
    flex: 1;
    padding-right: 1rem;
  }
  
  .faq-question i {
    color: #6b7280;
    transition: transform 0.3s ease;
    font-size: 0.875rem;
  }
  
  .faq-answer {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease;
    background: #f9fafb;
  }
  
  .faq-answer > div {
    padding: 1.25rem;
  }
  
  .faq-answer p {
    color: #4b5563;
    line-height: 1.6;
    margin-bottom: 1rem;
  }
  
  .faq-answer p:last-child {
    margin-bottom: 0;
  }
  
  .faq-answer ul, .faq-answer ol {
    color: #4b5563;
    margin-left: 1.5rem;
    margin-bottom: 1rem;
  }
  
  .faq-answer li {
    margin-bottom: 0.5rem;
  }
  
  .faq-item.active .faq-answer {
    max-height: none;
  }
  
  .faq-cta {
    margin-top: 3rem;
    text-align: center;
  }
  
  .faq-cta-content h3 {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
  }
  
  .faq-cta-content p {
    color: #6b7280;
    margin-bottom: 1.5rem;
  }
  
  .faq-cta-buttons {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
  }
  
  .results-count {
    text-align: center;
    color: #6b7280;
    font-size: 0.875rem;
    margin-top: 0.5rem;
  }
  
  .scroll-to-top {
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 3rem;
    height: 3rem;
    background: #000000;
    color: #ffffff;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 1000;
  }
  
  .scroll-to-top.visible {
    opacity: 1;
    visibility: visible;
  }
  
  .scroll-to-top:hover {
    background: #374151;
    transform: translateY(-2px);
  }
  
  mark {
    background: #fef3c7;
    color: #92400e;
    padding: 0.125rem 0.25rem;
    border-radius: 0.25rem;
  }
  
  @media (max-width: 768px) {
    .faq-categories {
      justify-content: flex-start;
      overflow-x: auto;
      padding-bottom: 0.5rem;
    }
    
    .category-btn {
      flex-shrink: 0;
      font-size: 0.875rem;
      padding: 0.5rem 0.75rem;
    }
    
    .faq-question {
      padding: 1rem;
    }
    
    .faq-question h3 {
      font-size: 1rem;
    }
    
    .faq-answer > div {
      padding: 1rem;
    }
    
    .faq-cta-buttons {
      flex-direction: column;
      align-items: center;
    }
    
    .faq-cta-buttons .btn {
      width: 100%;
      max-width: 300px;
    }
  }
`

// Inject FAQ styles
const styleSheet = document.createElement("style")
styleSheet.textContent = faqStyles
document.head.appendChild(styleSheet)

// Declare showNotification function
function showNotification(message, type) {
  console.log(`Notification (${type}): ${message}`)
}
