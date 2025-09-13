// Function to click checkboxes and Enroll button
async function clickCheckboxesAndEnroll() {
  // Wait for the loading image to disappear
  await waitForLoadingImageToHide();

  // Click all checkboxes
  document.querySelectorAll('input[type=checkbox]').forEach((item) => {
    item.click();
  });

  // Wait for a short delay (if needed)
  await new Promise((resolve) => setTimeout(resolve, 200));

  // Click the Enroll button
  const enrollButton = document.querySelector('a[text="Enroll"]');
  if (enrollButton) {
    enrollButton.click();
  }
}

// Function to wait for the loading image to hide
async function waitForLoadingImageToHide() {
  return new Promise((resolve) => {
    const observer = new MutationObserver((mutationsList) => {
      for (const mutation of mutationsList) {
        if (mutation.attributeName === 'style') {
          const processingElement = document.querySelector('#processing');
          if (
            processingElement &&
            processingElement.parentElement.style.visibility === 'hidden'
          ) {
            observer.disconnect();
            resolve();
          }
        }
      }
    });

    const processingElement = document.querySelector('#processing');
    if (processingElement) {
      observer.observe(processingElement.parentElement, {
        attributes: true
      });
    }
  });
}

// Recursive function to repeatedly click "Shopping Cart"
async function clickShoppingCartRecursively() {
  document.querySelectorAll('a').forEach(async (button) => {
    if ((button.text = 'Shopping Cart')) {
      button.click();
      await clickCheckboxesAndEnroll();
      await clickShoppingCartRecursively();
    }
  });
  //   if (shoppingCartButton) {
  //     shoppingCartButton.click();
  //     await clickCheckboxesAndEnroll();
  //     await clickShoppingCartRecursively();
  //   }
}

// Start the process
clickShoppingCartRecursively();
