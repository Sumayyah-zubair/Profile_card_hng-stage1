/**
 * Function to display the current time in milliseconds since the Unix epoch.
 */
function updateTimeInMilliseconds() {
  // 1. Get the current time in milliseconds since Jan 1, 1970
  const now = new Date();
  const milliseconds = now.getTime(); // or Date.now()
  
  // 2. Find the target HTML element using its data-testid attribute
  const timeElement = document.querySelector('[data-testid="test-user-time"]');

  // 3. Update the element's content
  if (timeElement) {
    // You can customize the text output here
    timeElement.textContent =` Current Time (UTC Milliseconds): ${milliseconds}`;
  }
}

// 1. Call the function immediately to display the time on page load
updateTimeInMilliseconds();

// 2. Set an interval to update the time frequently (every 100ms) 
//    to ensure the milliseconds value is visibly counting up.
setInterval(updateTimeInMilliseconds, 100);



// New code for Contact Form Validation
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    if (!form) return; // Exit if we are not on the contact page

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop the default submission
        
        // 1. Get elements and validation state
        const name = form.querySelector('[data-testid="test-contact-name"]');
        const email = form.querySelector('[data-testid="test-contact-email"]');
        const subject = form.querySelector('[data-testid="test-contact-subject"]');
        const message = form.querySelector('[data-testid="test-contact-message"]');
        const successMessage = form.querySelector('[data-testid="test-contact-success"]');
        
        let isValid = true;
        
        // Hide success message before re-validating
        successMessage.style.display = 'none';
        
        // Simple helper function to show/hide errors
        const displayError = (field, messageText) => {
            const errorElement = form.querySelector(`[data-testid="test-contact-error-${field.id}"]`);
            errorElement.textContent = messageText;
            field.setAttribute('aria-describedby', `test-contact-error-${field.id}`);
            if (messageText) {
                isValid = false;
            } else {
                field.removeAttribute('aria-describedby');
            }
        };

        // 2. Run Validation Rules
        
        // --- Full Name (Required) ---
        displayError(name, name.value.trim() === '' ? 'Full Name is required.' : '');

        // --- Email (Required & Valid Format) ---
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === '') {
            displayError(email, 'Email is required.');
        } else if (!emailRegex.test(email.value)) {
            displayError(email, 'Please enter a valid email address.');
        } else {
            displayError(email, '');
        }

        // --- Subject (Required) ---
        displayError(subject, subject.value.trim() === '' ? 'Subject is required.' : '');

        // --- Message (Required & Min 10 chars) ---
        if (message.value.trim() === '') {
            displayError(message, 'Message is required.');
        } else if (message.value.length < 10) {
            displayError(message, 'Message must be at least 10 characters long.');
        } else {
            displayError(message, '');
        }

        // 3. Handle Submission
        if (isValid) {
            // Success Logic:
            form.reset(); // Clear the form
            successMessage.style.display = 'block'; // Show success message
        }
    });
});