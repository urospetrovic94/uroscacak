// Debug: Ovo će se pojaviti u konzoli ako JS radi
console.log('JS učitan!');

function changeMessage() {
  const messageEl = document.getElementById('message');
  if (messageEl) {
    messageEl.textContent = 'Poruka promenjena! Ionic radi super!';
    messageEl.style.color = 'green';  // Dodatni CSS change za efekat
  } else {
    alert('Greška: Ne nalazi se #message element!');  // Debug alert
  }
}