const aldeanos = ["Fibrilio", "Narciso", "Vacarena", "Tendo", "Nendo"];
console.log(aldeanos[3]);
aldeanos.push("Cervasio");
console.log(aldeanos[5]);
aldeanos.unshift("Bambina");
console.log(aldeanos[0]);
aldeanos.splice(aldeanos.indexOf("Narciso"), 1, "Candela");
console.log(aldeanos);
console.log(aldeanos[aldeanos.length -1]);