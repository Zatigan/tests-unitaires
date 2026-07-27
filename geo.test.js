const calculateDistance = require('./geo');

let start = 0;
let end = 0;

afterEach(() => {
 let start = 0;
 let end = 0;
});

// La distance entre deux points identiques retourne exactement 0.
test("Calcule que la distance entre 2 points identiques vaut 0", () => {
 start = [48.8566, 2.3522];
 end = [48.8566, 2.3522];

 expect(calculateDistance(start, end)).toBe(0);
});

// La distance entre Paris [48.8566, 2.3522] et Londres [51.5074, -0.1278] est proche de 343556 mètres.
test("Vérifie que la distance entre Paris et Londres est d'environ 343556 mètres", () => {
 start = [48.8566, 2.3522]; // Paris (latitude, longitude)
 end = [51.5074, -0.1278]; // London (latitude, longitude)

 expect(calculateDistance(start, end)).toBeCloseTo(343556, 0);
});

// Une levée d'exception est attendue si les coordonnées start et end ne sont pas des tableaux.
test("Renvoie une erreur si les coordonnées n'ont pas la forme de tableaux", () => {
 start = 6743435;
 end = 387683;

 expect(() => {
  calculateDistance(start, end);
 }).toThrow();
});

// Une levée d'exception est attendue si les valeurs des tableaux start et end ne sont pas des nombres.
test("Renvoie une erreur si les tableaux contiennent autre chose que des nombres", () => {
 start = [true, false];
 end = ["Hello", "World !"];
 expect(() => {
  calculateDistance(start, end)
 }).toThrow();
})