let kijelzo = document.getElementById('display');
let gombok = document.querySelectorAll('button');

// Ez a függvény végzi a munkát
function szamol(jel) {
  if (jel === 'C') {
    kijelzo.value = '0';
  } 
  else if (jel === '⌫') {
    kijelzo.value = kijelzo.value.slice(0, -1);
    if (kijelzo.value === '') {
      kijelzo.value = '0';
    }
  } 
  else if (jel === '=') {
    // Kicseréljük a jeleket, hogy a gép értse őket
    let szoveg = kijelzo.value;
    szoveg = szoveg.replace('×', '*');
    szoveg = szoveg.replace('÷', '/');
    szoveg = szoveg.replace('−', '-');
    
    kijelzo.value = eval(szoveg);
  } 
  else {
    // Ha 0 van a kijelzőn, eltüntetjük az új szám előtt
    if (kijelzo.value === '0') {
      kijelzo.value = '';
    }
    kijelzo.value = kijelzo.value + jel;
  }
}

// 1. Egérkattintás figyelése minden gombra egy sima ciklussal
for (let i = 0; i < gombok.length; i++) {
  gombok[i].onclick = function() {
    szamol(gombok[i].textContent);
  };
}

// 2. Billentyűzet figyelése egyszerű if-ekkel
document.onkeydown = function(esemeny) {
  let billentyu = esemeny.key;

  if (billentyu >= '0' && billentyu <= '9') {
    szamol(billentyu);
  }
  if (billentyu === '+' || billentyu === '-' || billentyu === '.') {
    szamol(billentyu);
  }
  if (billentyu === '*') {
    szamol('×');
  }
  if (billentyu === '/') {
    szamol('÷');
  }
  if (billentyu === 'Enter' || billentyu === '=') {
    szamol('=');
  }
  if (billentyu === 'Backspace') {
    szamol('⌫');
  }
  if (billentyu === 'Escape') {
    szamol('C');
  }
};