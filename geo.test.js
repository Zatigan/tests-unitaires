const calculateDistance = require('./geo');


// La distance entre deux points identiques retourne exactement 0.
test("Calcule de la distance entre 2 points identiques", () => {
 const start = [48.8566, 2.3522];
 const end = [48.8566, 2.3522];
 
 expect(calculateDistance(start, end)).toBe(0);
});

// La distance entre Paris [48.8566, 2.3522] et Londres [51.5074, -0.1278] est proche de 343556 mètres.
// Une levée d'exception est attendue si les coordonnées start et end ne sont pas des tableaux.
// Une levée d'exception est attendue si les valeurs des tableaux start et end ne sont pas des nombres.