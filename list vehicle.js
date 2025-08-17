// List Vehicle Page Functionality
let currentStep = 1
const totalSteps = 4
const vehicleData = {}
const uploadedPhotos = []

document.addEventListener("DOMContentLoaded", () => {
  initializeListVehicle()
})

function initializeListVehicle() {
  setupFormSteps()
  setupPhotoUpload()
  setupFormValidation()
  populateYearOptions()
  setupFeatureSelection()
  setupPricingCalculator()
}

// Form Steps Management
function setupFormSteps() {
  updateStepIndicator()

  // Next/Previous button handlers
  window.nextStep = () => {
    if (validateCurrentStep()) {
      if (currentStep < totalSteps) {
        currentStep++
        showStep(currentStep)
        updateStepIndicator()
        saveFormData()
      }
    }
  }

  window.prevStep = () => {
    if (currentStep > 1) {
      currentStep--
      showStep(currentStep)
      updateStepIndicator()
    }
  }
}

function showStep(step) {
  // Hide all steps
  document.querySelectorAll(".form-step").forEach((stepEl) => {
    stepEl.classList.remove("active")
  })

  // Show current step
  const currentStepEl = document.getElementById(`step-${step}`)
  if (currentStepEl) {
    currentStepEl.classList.add("active")
  }

  // Update form navigation
  updateNavigationButtons()
}

function updateStepIndicator() {
  document.querySelectorAll(".step-item").forEach((item, index) => {
    const stepNumber = index + 1
    if (stepNumber <= currentStep) {
      item.classList.add("active")
    } else {
      item.classList.remove("active")
    }
  })
}

function updateNavigationButtons() {
  const navigation = document.querySelector(".form-navigation")
  if (!navigation) return

  const prevBtn = navigation.querySelector(".btn-outline")
  const nextBtn = navigation.querySelector(".btn-primary")

  if (prevBtn) {
    prevBtn.style.display = currentStep === 1 ? "none" : "inline-flex"
  }

  if (nextBtn) {
    if (currentStep === totalSteps) {
      nextBtn.textContent = "List My Vehicle"
      nextBtn.type = "submit"
    } else {
      nextBtn.textContent = currentStep === totalSteps - 1 ? "Review" : "Next Step"
      nextBtn.type = "button"
    }
  }
}

// Photo Upload Functionality
function setupPhotoUpload() {
  const uploadZone = document.getElementById("upload-zone")
  const photoInput = document.getElementById("photo-input")
  const photoPreview = document.getElementById("photo-preview")

  if (!uploadZone || !photoInput) return

  // Click to upload
  uploadZone.addEventListener("click", () => {
    photoInput.click()
  })

  // Drag and drop
  uploadZone.addEventListener("dragover", (e) => {
    e.preventDefault()
    uploadZone.classList.add("drag-over")
  })

  uploadZone.addEventListener("dragleave", () => {
    uploadZone.classList.remove("drag-over")
  })

  uploadZone.addEventListener("drop", (e) => {
    e.preventDefault()
    uploadZone.classList.remove("drag-over")
    handleFiles(e.dataTransfer.files)
  })

  // File input change
  photoInput.addEventListener("change", (e) => {
    handleFiles(e.target.files)
  })
}

function handleFiles(files) {
  Array.from(files).forEach((file) => {
    if (file.type.startsWith("image/")) {
      if (uploadedPhotos.length < 10) {
        uploadedPhotos.push(file)
        displayPhoto(file)
      } else {
        showNotification("Maximum 10 photos allowed", "error")
      }
    }
  })
}

function displayPhoto(file) {
  const photoPreview = document.getElementById("photo-preview")
  if (!photoPreview) return

  const reader = new FileReader()
  reader.onload = (e) => {
    const photoItem = document.createElement("div")
    photoItem.className = "photo-item"
    photoItem.innerHTML = `
      <img src="${e.target.result}" alt="Vehicle photo">
      <button type="button" class="photo-remove" onclick="removePhoto(${uploadedPhotos.length - 1})">
        <i class="fas fa-times"></i>
      </button>
    `
    photoPreview.appendChild(photoItem)
  }
  reader.readAsDataURL(file)
}

function removePhoto(index) {
  uploadedPhotos.splice(index, 1)
  refreshPhotoPreview()
}

function refreshPhotoPreview() {
  const photoPreview = document.getElementById("photo-preview")
  if (!photoPreview) return

  photoPreview.innerHTML = ""
  uploadedPhotos.forEach((file, index) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const photoItem = document.createElement("div")
      photoItem.className = "photo-item"
      photoItem.innerHTML = `
        <img src="${e.target.result}" alt="Vehicle photo">
        <button type="button" class="photo-remove" onclick="removePhoto(${index})">
          <i class="fas fa-times"></i>
        </button>
      `
      photoPreview.appendChild(photoItem)
    }
    reader.readAsDataURL(file)
  })
}

// Form Validation
function setupFormValidation() {
  const form = document.getElementById("list-vehicle-form")
  if (!form) return

  form.addEventListener("submit", handleFormSubmit)
}

function validateCurrentStep() {
  const currentStepEl = document.getElementById(`step-${currentStep}`)
  if (!currentStepEl) return false

  const requiredFields = currentStepEl.querySelectorAll("[required]")
  let isValid = true

  requiredFields.forEach((field) => {
    if (!field.value.trim()) {
      isValid = false
      field.style.borderColor = "#ef4444"
      showNotification(`Please fill in ${field.previousElementSibling?.textContent || "all required fields"}`, "error")
    } else {
      field.style.borderColor = "#d1d5db"
    }
  })

  // Step-specific validations
  if (currentStep === 2 && uploadedPhotos.length === 0) {
    isValid = false
    showNotification("Please upload at least one photo of your vehicle", "error")
  }

  return isValid
}

function handleFormSubmit(e) {
  e.preventDefault()

  if (!validateCurrentStep()) return

  // Collect all form data
  const formData = new FormData(e.target)
  const vehicleData = Object.fromEntries(formData.entries())

  // Add photos and features
  vehicleData.photos = uploadedPhotos
  vehicleData.features = getSelectedFeatures()

  // Show loading state
  const submitBtn = e.target.querySelector('button[type="submit"]')
  const originalText = submitBtn.innerHTML
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Listing Vehicle...'
  submitBtn.disabled = true

  // Simulate API call
  setTimeout(() => {
    showNotification("Vehicle listed successfully! Redirecting to dashboard...", "success")
    setTimeout(() => {
      window.location.href = "dashboard.html"
    }, 2000)
  }, 3000)
}

// Utility Functions
function populateYearOptions() {
  const yearSelect = document.getElementById("year")
  if (!yearSelect) return

  const currentYear = new Date().getFullYear()
  for (let year = currentYear; year >= 2010; year--) {
    const option = document.createElement("option")
    option.value = year
    option.textContent = year
    yearSelect.appendChild(option)
  }
}

function setupFeatureSelection() {
  const featureItems = document.querySelectorAll(".feature-item")
  featureItems.forEach((item) => {
    const checkbox = item.querySelector('input[type="checkbox"]')
    const label = item.querySelector("label")

    if (checkbox && label) {
      item.addEventListener("click", (e) => {
        if (e.target !== checkbox) {
          checkbox.checked = !checkbox.checked
        }
        item.classList.toggle("selected", checkbox.checked)
      })
    }
  })
}

function getSelectedFeatures() {
  const selectedFeatures = []
  document.querySelectorAll('input[name="features"]:checked').forEach((checkbox) => {
    selectedFeatures.push(checkbox.value)
  })
  return selectedFeatures
}

function setupPricingCalculator() {
  const dailyRateInput = document.getElementById("dailyRate")
  const weeklyRateInput = document.getElementById("weeklyRate")
  const monthlyRateInput = document.getElementById("monthlyRate")

  if (dailyRateInput) {
    dailyRateInput.addEventListener("input", (e) => {
      const dailyRate = Number.parseFloat(e.target.value) || 0

      if (weeklyRateInput && !weeklyRateInput.value) {
        weeklyRateInput.value = Math.round(dailyRate * 6.5)
      }

      if (monthlyRateInput && !monthlyRateInput.value) {
        monthlyRateInput.value = Math.round(dailyRate * 25)
      }
    })
  }
}

function saveFormData() {
  const currentStepEl = document.getElementById(`step-${currentStep - 1}`)
  if (!currentStepEl) return

  const inputs = currentStepEl.querySelectorAll("input, select, textarea")
  inputs.forEach((input) => {
    if (input.type === "checkbox" || input.type === "radio") {
      vehicleData[input.name] = input.checked ? input.value : vehicleData[input.name]
    } else {
      vehicleData[input.name] = input.value
    }
  })
}

// Review Step Functions
function populateReviewSummary() {
  const reviewSummary = document.getElementById("review-summary")
  if (!reviewSummary) return

  const summaryData = [
    { label: "Vehicle Type", value: vehicleData.vehicleType || "Not specified" },
    { label: "Make & Model", value: `${vehicleData.make || ""} ${vehicleData.model || ""}`.trim() || "Not specified" },
    { label: "Year", value: vehicleData.year || "Not specified" },
    { label: "Daily Rate", value: vehicleData.dailyRate ? `$${vehicleData.dailyRate}` : "Not specified" },
    { label: "Location", value: vehicleData.location || "Not specified" },
    { label: "Photos", value: `${uploadedPhotos.length} uploaded` },
    { label: "Features", value: getSelectedFeatures().length > 0 ? getSelectedFeatures().join(", ") : "None selected" },
  ]

  reviewSummary.innerHTML = summaryData
    .map(
      (item) => `
    <div class="summary-item">
      <span class="summary-label">${item.label}:</span>
      <span class="summary-value">${item.value}</span>
    </div>
  `,
    )
    .join("")
}

// Update review summary when reaching step 4
function updateReviewStep() {
  if (currentStep === 4) {
    populateReviewSummary()
  }
}

// Override showStep to include review update
const originalShowStep = showStep
window.showStep = (step) => {
  originalShowStep(step)
  if (step === 4) {
    updateReviewStep()
  }
}

// Notification function
function showNotification(message, type = "info") {
  if (window.showNotification) {
    window.showNotification(message, type)
  } else {
    alert(message)
  }
}

// Make functions globally available
window.removePhoto = removePhoto
window.nextStep = window.nextStep
window.prevStep = window.prevStep
