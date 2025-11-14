// Function to format messy order strings | Funktion zum Formatieren unordentlicher Bestellzeichenketten
function formatOrder(orderString) {
  // Define menu items in order with lowercase for matching and proper case for output | Definiere Menüpunkte in Reihenfolge mit Kleinbuchstaben zum Abgleichen und richtiger Groß-/Kleinschreibung für die Ausgabe
  const menuItems = [
    // Burger item with lowercase and display format | Burger-Element mit Kleinbuchstaben und Anzeigeformat
    { lowercase: "burger", display: "Burger" },
    // Fries item with lowercase and display format | Pommes-Element mit Kleinbuchstaben und Anzeigeformat
    { lowercase: "fries", display: "Fries" },
    // Chicken item with lowercase and display format | Hähnchen-Element mit Kleinbuchstaben und Anzeigeformat
    { lowercase: "chicken", display: "Chicken" },
    // Pizza item with lowercase and display format | Pizza-Element mit Kleinbuchstaben und Anzeigeformat
    { lowercase: "pizza", display: "Pizza" },
    // Sandwich item with lowercase and display format | Sandwich-Element mit Kleinbuchstaben und Anzeigeformat
    { lowercase: "sandwich", display: "Sandwich" },
    // Onion rings item with lowercase and display format | Zwiebelringe-Element mit Kleinbuchstaben und Anzeigeformat
    { lowercase: "onionrings", display: "Onionrings" },
    // Milkshake item with lowercase and display format | Milchshake-Element mit Kleinbuchstaben und Anzeigeformat
    { lowercase: "milkshake", display: "Milkshake" },
    // Coke item with lowercase and display format | Cola-Element mit Kleinbuchstaben und Anzeigeformat
    { lowercase: "coke", display: "Coke" },
  ];

  // Parse the order string and count occurrences | Parse die Bestellzeichenkette und zähle Vorkommen
  // Initialize empty object to store counts | Initialisiere leeres Objekt zum Speichern der Anzahlen
  const orderCounts = {};
  // Convert order string to lowercase for matching | Konvertiere Bestellzeichenkette in Kleinbuchstaben zum Abgleichen
  let remaining = orderString.toLowerCase();

  // Keep parsing until the string is empty | Fahre mit dem Parsen fort, bis die Zeichenkette leer ist
  while (remaining.length > 0) {
    // Initialize match flag as false | Initialisiere Übereinstimmungs-Flag als falsch
    let matched = false;

    // Try to match each menu item from the start of remaining string | Versuche jedes Menüelement vom Anfang der verbleibenden Zeichenkette abzugleichen
    for (const item of menuItems) {
      // Check if remaining string starts with current menu item | Überprüfe ob verbleibende Zeichenkette mit aktuellem Menüelement beginnt
      if (remaining.startsWith(item.lowercase)) {
        // Found a match | Übereinstimmung gefunden
        // Increment count for this item (or initialize to 1) | Erhöhe Anzahl für dieses Element (oder initialisiere auf 1)
        orderCounts[item.display] = (orderCounts[item.display] || 0) + 1;
        // Remove matched item from remaining string | Entferne übereinstimmendes Element aus verbleibender Zeichenkette
        remaining = remaining.substring(item.lowercase.length);
        // Set matched flag to true | Setze Übereinstimmungs-Flag auf wahr
        matched = true;
        // Exit the loop | Verlasse die Schleife
        break;
      }
    }

    // If no match found, skip one character (shouldn't happen with valid input) | Wenn keine Übereinstimmung gefunden, überspringe ein Zeichen (sollte bei gültiger Eingabe nicht passieren)
    if (!matched) {
      // Remove first character from remaining string | Entferne erstes Zeichen aus verbleibender Zeichenkette
      remaining = remaining.substring(1);
    }
  }

  // Build result in menu order | Baue Ergebnis in Menüreihenfolge
  // Initialize empty array for result | Initialisiere leeres Array für Ergebnis
  const result = [];
  // Iterate through menu items | Iteriere durch Menüelemente
  for (const item of menuItems) {
    // Get count for current item (or 0 if not found) | Hole Anzahl für aktuelles Element (oder 0 wenn nicht gefunden)
    const count = orderCounts[item.display] || 0;
    // Add item to result array as many times as it appears | Füge Element so oft zum Ergebnis-Array hinzu wie es vorkommt
    for (let i = 0; i < count; i++) {
      // Push item display name to result | Füge Element-Anzeigenamen zum Ergebnis hinzu
      result.push(item.display);
    }
  }

  // Join result array with spaces and return | Verbinde Ergebnis-Array mit Leerzeichen und gebe zurück
  return result.join(" ");
}

// Test cases | Testfälle
// Log first test case result | Gebe erstes Testfall-Ergebnis aus
console.log(
  // Format messy order with multiple items | Formatiere unordentliche Bestellung mit mehreren Elementen
  formatOrder("milkshakepizzachickenfriescokeburgerpizzasandwichmilkshakepizza")
);
// Expected: "Burger Fries Chicken Pizza Pizza Pizza Sandwich Milkshake Milkshake Coke" | Erwartet: "Burger Fries Chicken Pizza Pizza Pizza Sandwich Milkshake Milkshake Coke"

// Log second test case result | Gebe zweites Testfall-Ergebnis aus
console.log(formatOrder("pizzapizzapizza"));
// Expected: "Pizza Pizza Pizza" | Erwartet: "Pizza Pizza Pizza"

// Log third test case result | Gebe drittes Testfall-Ergebnis aus
console.log(formatOrder("burgerfriesburgerfriesburgerfries"));
// Expected: "Burger Fries Burger Fries Burger Fries" | Erwartet: "Burger Fries Burger Fries Burger Fries"

// Log fourth test case result | Gebe viertes Testfall-Ergebnis aus
console.log(formatOrder("onionringsmilkshakeonionringsmilkshake"));
// Expected: "Onionrings Onionrings Milkshake Milkshake" | Erwartet: "Onionrings Onionrings Milkshake Milkshake"

// Log fifth test case result | Gebe fünftes Testfall-Ergebnis aus
console.log(formatOrder("cokecokecoke"));
// Expected: "Coke Coke Coke" | Erwartet: "Coke Coke Coke"

// Export the function for use in other modules | Exportiere die Funktion zur Verwendung in anderen Modulen
module.exports = formatOrder;
