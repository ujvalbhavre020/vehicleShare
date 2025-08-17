document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("register-form")
  const togglePasswordBtn = document.getElementById("toggle-password")
  const toggleConfirmPasswordBtn = document.getElementById("toggle-confirm-password")
  const passwordInput = document.getElementById("password")
  const confirmPasswordInput = document.getElementById("confirmPassword")
  const userTypeRadios = document.querySelectorAll('input[name="userType"]')
  const benefitsTitle = document.getElementById("benefits-title")
  const benefitsList = document.getElementById("benefits-list")

  // Toggle password visibility
  if (togglePasswordBtn && passwordInput) {
    togglePasswordBtn.addEventListener("click", function () {
      const type = passwordInput.getAttribute("type") === "password" ? "text" : "password"
      passwordInput.setAttribute("type", type)

      const icon = this.querySelector("i")
      icon.className = type === "password" ? "fas fa-eye" : "fas fa-eye-slash"
    })
  }

  if (toggleConfirmPasswordBtn && confirmPasswordInput) {
    toggleConfirmPasswordBtn.addEventListener("click", function () {
      const type = confirmPasswordInput.getAttribute("type") === "password" ? "text" : "password"
      confirmPasswordInput.setAttribute("type", type)

      const icon = this.querySelector("i")
      icon.className = type === "password" ? "fas fa-eye" : "fas fa-eye-slash"
    })
  }

  // Update benefits based on user type
  function updateBenefits(userType) {
    if (benefitsTitle && benefitsList) {
      if (userType === "owner") {
        benefitsTitle.textContent = "Start Earning Today"
        benefitsList.innerHTML = `
          <li>Earn up to $1,200+ per month</li>
          <li>$1M insurance coverage included</li>
          <li>Verified renters only</li>
          <li>24/7 roadside assistance</li>
        `
      } else {
        benefitsTitle.textContent = "Why Choose VehicleShare?"
        benefitsList.innerHTML = `
          <li>Wide selection of vehicles</li>
          <li>Competitive pricing</li>
          <li>24/7 customer support</li>
          <li>Secure payment processing</li>
        `
      }
    }
  }

  // Listen for user type changes
  userTypeRadios.forEach((radio) => {
    radio.addEventListener("change", (e) => {
      updateBenefits(e.target.value)

      // Update visual selection
      const options = document.querySelectorAll(".user-type-option")
      options.forEach((option) => {
        option.style.borderColor = "#d1d5db"
        option.style.background = "#ffffff"
      })

      const selectedOption = e.target.closest(".user-type-option")
      if (selectedOption) {
        selectedOption.style.borderColor = "#000000"
        selectedOption.style.background = "#f9fafb"
      }
    })
  })

  // Handle social registration buttons
  const socialButtons = document.querySelectorAll(".social-btn")
  socialButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault()
      const provider = this.textContent.includes("Google") ? "Google" : "Facebook"
      showNotification(`${provider} registration is not implemented in this demo.`, "info")
    })
  })

  // Handle registration form submission
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const firstName = document.getElementById("firstName").value
      const lastName = document.getElementById("lastName").value
      const email = document.getElementById("email").value
      const phone = document.getElementById("phone").value
      const password = document.getElementById("password").value
      const confirmPassword = document.getElementById("confirmPassword").value
      const terms = document.getElementById("terms").checked
      const userType = document.querySelector('input[name="userType"]:checked').value

      // Basic validation
      if (!firstName || !lastName || !email || !phone || !password || !confirmPassword) {
        showNotification("Please fill in all fields.", "error")
        return
      }

      if (!isValidEmail(email)) {
        showNotification("Please enter a valid email address.", "error")
        return
      }

      if (password.length < 6) {
        showNotification("Password must be at least 6 characters long.", "error")
        return
      }

      if (password !== confirmPassword) {
        showNotification("Passwords do not match.", "error")
        return
      }

      if (!terms) {
        showNotification("Please agree to the Terms and Conditions.", "error")
        return
      }

      // Simulate registration process
      const submitBtn = registerForm.querySelector('button[type="submit"]')
      const originalText = submitBtn.innerHTML

      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...'
      submitBtn.disabled = true

      // Simulate API call
      setTimeout(() => {
        // Save user data
        const userData = {
          firstName,
          lastName,
          email,
          phone,
          userType,
          name: firstName,
          registrationTime: new Date().toISOString(),
        }

        saveToStorage("user", userData)
        showNotification("Account created successfully! Redirecting...", "success")

        // Redirect to dashboard
        setTimeout(() => {
          window.location.href = "login.html"
        }, 1500)
      }, 2000)
    })
  }

  // Initialize with default user type
  updateBenefits("renter")
})

// Email validation helper
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Notification function (if not available from script.js)
function showNotification(message, type = "info") {
  if (window.showNotification) {
    window.showNotification(message, type)
  } else {
    alert(message)
  }
}

// Storage functions (if not available from script.js)
function saveToStorage(key, data) {
  if (window.saveToStorage) {
    window.saveToStorage(key, data)
  } else {
    try {
      localStorage.setItem(key, JSON.stringify(data))
    } catch (error) {
      console.error("Error saving to localStorage:", error)
    }
  }
}
