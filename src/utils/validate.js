/**
 * Validate Email Format
 * @param {string} email
 * @returns {boolean}
 */
export const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };
  
  /**
   * Validate Password Strength
   * Password must have at least 6 characters, 1 uppercase, 1 lowercase, 1 number
   * @param {string} password
   * @returns {boolean}
   */
  export const isValidPassword = (password) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
    return regex.test(password);
  };
  
  /**
   * Check if a field is empty
   * @param {string} value
   * @returns {boolean}
   */
  export const isRequired = (value) => {
    return value && value.trim() !== "";
  };
  
  /**
   * Validate name (only letters and spaces)
   * @param {string} name
   * @returns {boolean}
   */
  export const isValidName = (name) => {
    const regex = /^[A-Za-z ]+$/;
    return regex.test(name.trim());
  };
  
  /**
   * Validate seat selection
   * @param {Array} seats
   * @returns {boolean}
   */
  export const isSeatSelected = (seats) => {
    return Array.isArray(seats) && seats.length > 0;
  };
  