const alphabet = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];

function shift(c, n) {
  const id = alphabet.indexOf(c);
  const ni = (id + n) % 26;
  return alphabet[ni];
}

export function enc(n, txt) {
  let w = "";
  for (let i = 0; i < txt.length; i++) {
    let c = txt.charAt(i);
    let l = c.toLowerCase();
    if (/[0-9]/.test(c)) { w += c; continue; }
    if (l === "ñ") { w += c; continue; }
    if (alphabet.includes(l)) { w += shift(l, Number(n)); continue; }
    w += c;
  }
  return w;
}

export function dec(n, txt) {
  let w = "";
  for (let i = 0; i < txt.length; i++) {
    let c = txt.charAt(i);
    let l = c.toLowerCase();
    if (/[0-9]/.test(c)) { w += c; continue; }
    if (l === "ñ") { w += c; continue; }
    if (alphabet.includes(l)) {
      const id = alphabet.indexOf(l);
      const ni = (id - Number(n) + 26) % 26;
      w += alphabet[ni];
      continue;
    }
    w += c;
  }
  return w;
}
