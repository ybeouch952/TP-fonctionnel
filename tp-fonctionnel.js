// TP - introduction au fonctionnel
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
// Partie 1 : fonctions pures et effets de bord
// on commence simple pour voir la diff entre pur et impure
var counter = 0; // variable globale (pas ouf pour la pureté)
// fonction pure : depend juste des params
function add(a, b) {
    return a + b;
}
// fonction impure : change counter a chaque appel
function increment() {
    counter++;
    return counter;
}
// tests
console.log("test add :");
console.log(add(2, 3)); // tjr le meme res
console.log(add(2, 3)); // logique car c'est "pure"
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
var student = { name: "Léo", grade: 14 };
// fonction qui return un nouvel obj sans toucher l'ancien
function updateGrade(etud, newGrade) {
    return __assign(__assign({}, etud), { grade: newGrade }); // copie + modif
}
// test
var updated = updateGrade(student, 18);
console.log("ancien student :", student); // reste 14
console.log("nouveau student :", updated); // devient 18
// Partie 3 : fonctions d'ordre superieur
// (on passe une fonction en param, c'est le principe)
function applyNTimes(f, n, x) {
    var result = x; // valeur de départ
    for (var i = 0; i < n; i++) {
        result = f(result); // on réapplique f
    }
    return result;
}
// test
var double = function (x) { return x * 2; };
console.log("applyNTimes :", applyNTimes(double, 3, 1)); // 1 -> 2 -> 4 -> 8
// Partie 4 : map, filter, reduce
// on travaille les tableaux "a la fonctionnelle"
var numbers = [1, 2, 3, 4, 5, 6];
// Exo 4.1 : pairs -> *2 -> somme
var totalPairs = numbers
    .filter(function (n) { return n % 2 === 0; }) // garde les pairs
    .map(function (n) { return n * 2; }) // on multiplie par 2
    .reduce(function (acc, v) { return acc + v; }, 0); // on additionne tout
console.log("totalPairs =", totalPairs); // 24 normalement
// Exo 4.2 : fonctions pures
function sum(tab) {
    return tab.reduce(function (acc, v) { return acc + v; }, 0);
}
function average(tab) {
    return sum(tab) / tab.length; // moyenne simple
}
function product(tab) {
    return tab.reduce(function (acc, v) { return acc * v; }, 1); // produit
}
console.log("sum =", sum(numbers));
console.log("average =", average(numbers));
console.log("product =", product(numbers));
// Partie 5 : autres fonctions de liste
var users = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 15 },
    { name: "Charlie", age: 30 },
    { name: "Diana", age: 17 },
];
// Exo 5.1 — find : récup le premier majeur
var firstAdult = users.find(function (u) { return u.age >= 18; });
console.log("premier majeur :", firstAdult);
// Exo 5.2 — some / every
var hasMinor = users.some(function (u) { return u.age < 18; }); // check si y'a un mineur
var allOver10 = users.every(function (u) { return u.age > 10; }); // check si tous >10
console.log("au moins un mineur ?", hasMinor);
console.log("tous > 10 ans ?", allOver10);
// Exo 5.3 — includes
var names = users.map(function (u) { return u.name; });
console.log("Alice dans la liste ?", names.includes("Alice"));
console.log("Eve dans la liste ?", names.includes("Eve")); // false normal
// Exo 5.4 — flatMap
var usersWithHobbies = [
    { name: "Alice", hobbies: ["climbing", "yoga"] },
    { name: "Bob", hobbies: ["gaming"] },
    { name: "Charlie", hobbies: ["reading", "hiking"] },
];
var allHobbies = usersWithHobbies.flatMap(function (u) { return u.hobbies; }); // aplatit
console.log("tous les hobbies :", allHobbies);
// Exo 5.5 — sort et slice
// important : on copie users pour pas le modifier
var sortedByAge = __spreadArray([], users, true).sort(function (a, b) { return a.age - b.age; });
var twoYoungest = sortedByAge.slice(0, 2); // les 2 plus jeunes
console.log("tries par age (copie) :", sortedByAge);
console.log("2 plus jeunes :", twoYoungest);
var data = [
    { name: "Alice", age: 25, country: "France" },
    { name: "Bob", age: 15, country: "France" },
    { name: "Charlie", age: 30, country: "Spain" },
    { name: "Diana", age: 22, country: "France" },
];
// 1. adultes francais
var frenchAdults = data.filter(function (u) { return u.country === "France" && u.age >= 18; });
// 2. leurs noms
var frenchAdultNames = frenchAdults.map(function (u) { return u.name; });
// 3. tri par age desc
var sortedDesc = __spreadArray([], frenchAdults, true).sort(function (a, b) { return b.age - a.age; });
// 4. moyenne d'age
var averageAge = frenchAdults.reduce(function (acc, u) { return acc + u.age; }, 0) / frenchAdults.length;
console.log("adultes francais :", frenchAdults);
console.log("leurs noms :", frenchAdultNames);
console.log("tries par age (desc) :", sortedDesc);
console.log("moyenne d'age :", averageAge);
