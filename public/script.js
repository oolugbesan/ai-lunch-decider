async function getSuggestion(surprise) {
  const ingredients = document.getElementById('ingredients').value;
  const resultDiv = document.getElementById('result');
  const loadingDiv = document.getElementById('loading');
  const suggestBtn = document.getElementById('suggest-btn');
  const surpriseBtn = document.getElementById('surprise-btn');

  if (!ingredients.trim()) {
    resultDiv.textContent = 'Tell me what you have available first!';
    resultDiv.classList.remove('hidden');
    return;
  }

  suggestBtn.disabled = true;
  surpriseBtn.disabled = true;
  resultDiv.classList.add('hidden');
  loadingDiv.classList.remove('hidden');

  try {
    const response = await fetch('/api/suggest', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ingredients, surprise }),
    });

    const data = await response.json();

    if (response.ok) {
      resultDiv.textContent = data.suggestion;
    } else {
      resultDiv.textContent = data.error || 'Something went wrong. Try again!';
    }
  } catch (error) {
    resultDiv.textContent = 'Could not connect to the server. Is it running?';
  }

  // Hide loading and show result
  loadingDiv.classList.add('hidden');
  resultDiv.classList.remove('hidden');

  // Re-enable the buttons (Must be INSIDE the function!)
  suggestBtn.disabled = false;
  surpriseBtn.disabled = false;
} // <--- Move the closing bracket here to end the function!