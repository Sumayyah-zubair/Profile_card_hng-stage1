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