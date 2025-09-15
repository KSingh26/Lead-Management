import { useState, useEffect, useMemo } from 'react';

/**
 * Custom hook for localStorage management
 * Automatically syncs state with localStorage and handles JSON parsing/stringifying
 * 
 * @param {string} key - The localStorage key
 * @param {any} initialValue - Initial value if no stored value exists
 * @returns {[any, Function]} - [storedValue, setValue] tuple
 */
export const useLocalStorage = (key, initialValue) => {
  // Get stored value from localStorage or use initial value
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Set value to localStorage
  const setValue = (value) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
};

/**
 * Custom hook for lead search functionality
 * Handles search term state and filtering logic
 * 
 * @param {Array} leads - Array of lead objects to search through
 * @returns {Object} - {searchTerm, setSearchTerm, filteredLeads}
 */
export const useLeadSearch = (leads) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLeads = useMemo(() => {
    if (!searchTerm.trim()) {
      return leads;
    }

    const term = searchTerm.toLowerCase().trim();
    return leads.filter(lead =>
      lead.name.toLowerCase().includes(term) ||
      lead.email.toLowerCase().includes(term) ||
      lead.phone.includes(term)
    );
  }, [leads, searchTerm]);

  return {
    searchTerm,
    setSearchTerm,
    filteredLeads
  };
};

/**
 * Custom hook for form validation
 * Handles form state, validation, and submission
 * 
 * @param {Object} initialValues - Initial form values
 * @param {Function} validationFn - Validation function
 * @param {Function} onSubmit - Submit handler
 * @returns {Object} - Form state and handlers
 */
export const useForm = (initialValues, validationFn, onSubmit) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const validationErrors = validationFn(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitting(false);
      return;
    }

    try {
      await onSubmit(values);
      setValues(initialValues);
      setErrors({});
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setIsSubmitting(false);
  };

  return {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm,
    setValues,
    setErrors
  };
};