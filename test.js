document.querySelectorAll('input[type=checkbox]').forEach((item) => {
  item.click();
  clickEnroll();
});

function clickEnroll() {
  document.querySelectorAll('a').forEach((btn) => {
    if (btn.text === 'Enroll') {
      btn.click();
    }
  });
}

function clickEnroll() {
  document.querySelectorAll('a').forEach((btn) => {
    if (btn.text === 'Yes') {
      btn.click();
    }
  });
}

document.querySelectorAll('a').forEach(async (item) => {
  if (item.text === 'Shopping Cart') {
    item.addEventListener('click', () => {
      while (
        document.querySelector('#processing').parentElement.style.visibility ===
        'hidden'
      ) {
        console.log('Not visible');
        document.querySelectorAll('a').forEach((btn) => {
          if (btn.text === 'Enroll') {
            document
              .querySelectorAll('input[type=checkbox]')
              .forEach((item) => {
                item.click();
              });
            setTimeout(() => {
              // btn.click();
            }, 200);
          }
        });
        break;
      }
    });
  }
});

if (
  document.querySelector('#processing').parentElement.style.visibility ===
  'hidden'
) {
  console.log('Hi');
}

// BASIC
document.querySelectorAll('a').forEach(async (item) => {
  if (item.text === 'Shopping Cart') {
    item.addEventListener('click', () => {
      while (
        document.querySelector('#processing').parentElement.style.visibility ===
        'hidden'
      ) {
        console.log('Not visible');
        document.querySelectorAll('a').forEach((btn) => {
          if (btn.text === 'Enroll') {
            document
              .querySelectorAll('input[type=checkbox]')
              .forEach((item) => {
                item.click();
              });
            setTimeout(() => {
              // btn.click();
            }, 200);
          }
        });
        break;
      }
    });
  }
});

document.querySelectorAll('input[type=checkbox]').forEach((item) => {
  item.click();
  clickEnroll();
});

function clickEnroll() {
  document.querySelectorAll('a').forEach((btn) => {
    if (btn.text === 'Enroll') {
      btn.click();
    }
  });
}

// SECOND
document.querySelectorAll('a').forEach((btn) => {
  if (btn.text === 'Yes') {
    btn.click();
  }
});
