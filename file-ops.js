const fs = require('fs');

// Créer le fichier welcome.txt
fs.writeFileSync('welcome.txt', 'Hello Node', 'utf8');

// Lire le fichier et afficher son contenu
const data = fs.readFileSync('welcome.txt', 'utf8');
console.log(data);
