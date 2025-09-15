
// Validation utility for lead form data
export const validateLead = (data) => {
  const errors = {};

  // Name validation
  if (!data.name?.trim()) {
    errors.name = 'Name is required';
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  } else if (data.name.trim().length > 50) {
    errors.name = 'Name must not exceed 50 characters';
  } else if (!/^[a-zA-Z\s'-]+$/.test(data.name.trim())) {
    errors.name = 'Name can only contain letters, spaces, hyphens, and apostrophes';
  }

  // Email validation
  if (!data.email?.trim()) {
    errors.email = 'Email is required';
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email.trim())) {
      errors.email = 'Please enter a valid email address';
    } else if (data.email.trim().length > 100) {
      errors.email = 'Email must not exceed 100 characters';
    }
  }

  // Phone validation
  if (!data.phone?.trim()) {
    errors.phone = 'Phone number is required';
  } else {
    // Remove all non-digit characters for validation
    const digitsOnly = data.phone.replace(/\D/g, '');
    if (digitsOnly.length !== 10) {
      errors.phone = 'Phone number must be exactly 10 digits';
    } else if (!/^[0-9]{10}$/.test(digitsOnly)) {
      errors.phone = 'Please enter a valid 10-digit phone number';
    }
  }

  // Message validation (optional field)
  if (data.message && data.message.length > 500) {
    errors.message = 'Message must not exceed 500 characters';
  }

  return errors;
};

// Format phone number for display
export const formatPhoneNumber = (phoneNumber) => {
  const cleaned = phoneNumber.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return phoneNumber;
};

// Validate individual field (for real-time validation)
export const validateField = (fieldName, value, allData = {}) => {
  const tempData = { ...allData, [fieldName]: value };
  const errors = validateLead(tempData);
  return errors[fieldName] || '';
};
