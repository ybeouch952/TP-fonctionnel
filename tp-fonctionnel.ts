// TP - introduction au fonctionnel

// Partie 1 : fonctions pures et effets de bord
// on commence simple pour voir la diff entre pur et impure

let counter: number = 0; // variable globale (pas ouf pour la pureté)

// fonction pure : depend juste des params
function add(a: number, b: number): number {
  return a + b;
}

// fonction impure : change counter a chaque appel
function increment(): number {
  counter++;
  return counter;
}

// tests
console.log("test add :");
console.log(add(2, 3));   // tjr le meme res
console.log(add(2, 3));   // logique car c'est "pure"

console.log("test increment :");
console.log(increment()); // ca change car ca depend du counter
console.log(increment());
console.log(increment());

// Questions :
//
// Pourquoi add est-elle previsible ?
// -> c'est une fonction pure donc meme valeurs -> meme resultat.
//
// Pourquoi increment ne l'est pas ?
// -> elle modifie counter donc resultat pas stable (effet de bord).



// Partie 2 : Immutabilite
// ici on evite de modifier les objets directement

const student = { name: "Léo", grade: 14 };

// fonction qui return un nouvel obj sans toucher l'ancien
function updateGrade(etud: { name: string; grade: number }, newGrade: number) {
  return { ...etud, grade: newGrade }; // copie + modif
}

// test
const updated = updateGrade(student, 18);
console.log("ancien student :", student);   // reste 14
console.log("nouveau student :", updated); // devient 18



// Partie 3 : fonctions d'ordre superieur
// (on passe une fonction en param, c'est le principe)

function applyNTimes(f: (x: number) => number, n: number, x: number): number {
  let result = x; // valeur de départ
  for (let i = 0; i < n; i++) {
    result = f(result); // on réapplique f
  }
  return result;
}

// test
const double = (x: number) => x * 2;
console.log("applyNTimes :", applyNTimes(double, 3, 1)); // 1 -> 2 -> 4 -> 8



// Partie 4 : map, filter, reduce
// on travaille les tableaux "a la fonctionnelle"

const numbers = [1, 2, 3, 4, 5, 6];

// Exo 4.1 : pairs -> *2 -> somme
const totalPairs = numbers
  .filter(n => n % 2 === 0)   // garde les pairs
  .map(n => n * 2)            // on multiplie par 2
  .reduce((acc, v) => acc + v, 0); // on additionne tout

console.log("totalPairs =", totalPairs); // 24 normalement


// Exo 4.2 : fonctions pures
function sum(tab: number[]): number {
  return tab.reduce((acc, v) => acc + v, 0);
}

function average(tab: number[]): number {
  return sum(tab) / tab.length; // moyenne simple
}

function product(tab: number[]): number {
  return tab.reduce((acc, v) => acc * v, 1); // produit
}

console.log("sum =", sum(numbers));
console.log("average =", average(numbers));
console.log("product =", product(numbers));



// Partie 5 : autres fonctions de liste

const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];

// Exo 5.1 — find : récup le premier majeur
const firstAdult = users.find(u => u.age >= 18);
console.log("premier majeur :", firstAdult);

// Exo 5.2 — some / every
const hasMinor = users.some(u => u.age < 18);      // check si y'a un mineur
const allOver10 = users.every(u => u.age > 10);    // check si tous >10

console.log("au moins un mineur ?", hasMinor);
console.log("tous > 10 ans ?", allOver10);

// Exo 5.3 — includes
const names = users.map(u => u.name);

console.log("Alice dans la liste ?", names.includes("Alice"));
console.log("Eve dans la liste ?", names.includes("Eve")); // false normal

// Exo 5.4 — flatMap
const usersWithHobbies = [
  { name: "Alice", hobbies: ["climbing", "yoga"] },
  { name: "Bob", hobbies: ["gaming"] },
  { name: "Charlie", hobbies: ["reading", "hiking"] },
];

const allHobbies = usersWithHobbies.flatMap(u => u.hobbies); // aplatit
console.log("tous les hobbies :", allHobbies);

// Exo 5.5 — sort et slice
// important : on copie users pour pas le modifier
const sortedByAge = [...users].sort((a, b) => a.age - b.age);
const twoYoungest = sortedByAge.slice(0, 2); // les 2 plus jeunes

console.log("tries par age (copie) :", sortedByAge);
console.log("2 plus jeunes :", twoYoungest);



// Partie bonus : cas concret
// une mini pipeline propre sur un tableau d'objets

type User = { name: string; age: number; country: string };

const data: User[] = [
  { name: "Alice", age: 25, country: "France" },
  { name: "Bob", age: 15, country: "France" },
  { name: "Charlie", age: 30, country: "Spain" },
  { name: "Diana", age: 22, country: "France" },
];

// 1. adultes francais
const frenchAdults = data.filter(u => u.country === "France" && u.age >= 18);

// 2. leurs noms
const frenchAdultNames = frenchAdults.map(u => u.name);

// 3. tri par age desc
const sortedDesc = [...frenchAdults].sort((a, b) => b.age - a.age);

// 4. moyenne d'age
const averageAge =
  frenchAdults.reduce((acc, u) => acc + u.age, 0) / frenchAdults.length;

console.log("adultes francais :", frenchAdults);
console.log("leurs noms :", frenchAdultNames);
console.log("tries par age (desc) :", sortedDesc);
console.log("moyenne d'age :", averageAge);


