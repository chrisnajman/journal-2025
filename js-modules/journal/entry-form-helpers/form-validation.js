function validateField(field) {
  const group = field.closest(".form-group")
  if (!group) return true

  const errorEl = group.querySelector(".error-message")

  if (!field.validity.valid) {
    errorEl.textContent = field.dataset.error || "This field is required"
    return false
  }

  errorEl.textContent = ""
  return true
}

export function validateForm(form) {
  let isValid = true

  const fields = form.querySelectorAll("input[required], textarea[required]")

  fields.forEach((field) => {
    if (!validateField(field)) {
      isValid = false
    }
  })

  return isValid
}
