// Toggle background color on button click
function changeBgColor() {
  const currentColor = document.body.style.backgroundColor.toLowerCase();
  if (currentColor === 'darkgreen') {
    document.body.style.backgroundColor = '#a4d787'; 
  } else {
    document.body.style.backgroundColor = 'darkgreen';
  }
}
