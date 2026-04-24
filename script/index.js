/*
    Webseite .......: Wechseln
    Autor .........: Frank Sosterne Teumawe

    Beschreibung :
        Dieser Währungsrechner zeigt eine Wechselkurstabelle für 7 Währungen

*/

let index_1, index_2;

const button_wechseln = document.getElementById("button-wechseln");
const button_Tabelle = document.getElementById("button-tabelle");

let zahl_feld_1 = document.getElementById("feld-ware1");
let zahl_feld_2 = document.getElementById("feld-ware2");
let betrag_feld = document.getElementById("feld-betrag");
let rate_feld = document.getElementById("feld-rate");
let ergebnis_feld = document.getElementById("feld-ergebnis");

let ware = [
  "euro",
  "dollars",
  "fcfa",
  "swiss franc",
  "chinese yuan",
  "indian rupee",
  "indonesian rupiah",
];

// Wechselkurse relativ zu Euro
let wareRate = [1, 1.17, 656, 0.98, 7.4, 84.47, 16185.62];

/* Währungssymbole */
let wareSymbol = {
  euro: "€",
  dollars: "$",
  fcfa: "franc",
  "swiss franc": "CHF",
  "chinese yuan": "¥",
  "indian rupee": "₹",
  "indonesian rupiah": "Rp",
};

const titel_Der_Tabelle = document.getElementById("abschnitt-2");

// Event-Listener
zahl_feld_1.addEventListener("change", function () {
  convert(this.id, this.value);
});

zahl_feld_2.addEventListener("change", function () {
  convert(this.id, this.value);
});

betrag_feld.addEventListener("input", function () {
  berechnen();
});

rate_feld.addEventListener("input", function () {
  convert(this.id, this.value);
});

// Startwerte setzen
rate_finden();
berechnen();

// Diese Methode findet den Wechselkurs abhängig von den Werten im Feld 1 und Feld 2
function rate_finden() {
  for (let element of ware) {
    if (element === zahl_feld_1.value.toLowerCase()) {
      index_1 = ware.indexOf(element);
    }

    if (element === zahl_feld_2.value.toLowerCase()) {
      index_2 = ware.indexOf(element);
    }
  }

  rate_feld.value = String((wareRate[index_2] / wareRate[index_1]).toFixed(4));

  titel_Der_Tabelle.innerHTML =
      "<strong>Austauschrate " +
      zahl_feld_1.options[zahl_feld_1.selectedIndex].text +
      " / " +
      zahl_feld_2.options[zahl_feld_2.selectedIndex].text +
      " = " +
      String(rate_feld.value) +
      "</strong>";

  berechnen();
}

// Diese Methode berechnet den Betrag in Währung 2
function berechnen() {
  let betrag = Number(betrag_feld.value);
  let rate = Number(rate_feld.value);

  // Validierung: Leeres Feld
  if (betrag_feld.value === "") {
    ergebnis_feld.value = "";
    return;
  }

  // Validierung für negative Zahlen
  if (betrag < 0) {
    ergebnis_feld.value = "Bitte positive Zahl eingeben";
    return;
  }

  let ergebnis = betrag * rate;

  /* Symbol anzeigen */
  ergebnis_feld.value =
      ergebnis.toFixed(2) + " " + wareSymbol[zahl_feld_2.value];
}

// Diese Methode reagiert auf Änderungen
function convert(id, valeur) {
  if (id === "feld-ware1") {
    rate_finden();
  } else if (id === "feld-ware2") {
    rate_finden();
  } else if (id === "feld-rate") {
    berechnen();

    titel_Der_Tabelle.innerHTML =
        "<strong>Austauschrate " +
        zahl_feld_1.options[zahl_feld_1.selectedIndex].text +
        " / " +
        zahl_feld_2.options[zahl_feld_2.selectedIndex].text +
        " = " +
        String(rate_feld.value) +
        "</strong>";
  }
}

// Die Methode wechseln() tauscht die Werte von Feld 1 und Feld 2
button_wechseln.addEventListener("click", wechseln);

function wechseln(event) {
  event.preventDefault();

  let temp = zahl_feld_1.value;
  zahl_feld_1.value = zahl_feld_2.value;
  zahl_feld_2.value = temp;

  rate_finden();
}

// Die Methode tabelle_erstellen() erzeugt eine Tabelle
button_Tabelle.addEventListener("click", tabelle_erstellen);

function tabelle_erstellen(event) {
  event.preventDefault();

  let kommende_tabelle = document.createElement("table");
  let tabellekopf = document.createElement("thead");
  let tabellenkoerper = document.createElement("tbody");

  /* Symbol im Tabellenkopf */
  tabellekopf.innerHTML =
      "<tr><th>" +
      wareSymbol[zahl_feld_1.value] +
      " " +
      zahl_feld_1.options[zahl_feld_1.selectedIndex].text +
      "</th><th>" +
      wareSymbol[zahl_feld_2.value] +
      " " +
      zahl_feld_2.options[zahl_feld_2.selectedIndex].text +
      "</th></tr>";

  // Tabelle: Zeilen 1-10 (gelb)
  for (let i = 1; i <= 10; i++) {
    let zeile_1_bis_10 = document.createElement("tr");

    let zelle_links = document.createElement("td");
    let zelle_rechts = document.createElement("td");

    let text_links = document.createTextNode(
        String(i.toFixed(2)) + " " + wareSymbol[zahl_feld_1.value],
    );
    let text_rechts = document.createTextNode(
        String((Number(rate_feld.value) * i).toFixed(2)) +
        " " +
        wareSymbol[zahl_feld_2.value],
    );

    zelle_links.appendChild(text_links);
    zelle_rechts.appendChild(text_rechts);

    zeile_1_bis_10.appendChild(zelle_links);
    zeile_1_bis_10.appendChild(zelle_rechts);

    zeile_1_bis_10.classList.add("gelb");

    tabellenkoerper.appendChild(zeile_1_bis_10);
  }

  // Tabelle: Zeilen 20-100 (blau)
  for (let i = 20; i <= 100; i = i + 10) {
    let zeile_20_bis_100 = document.createElement("tr");

    let zelle_links = document.createElement("td");
    let zelle_rechts = document.createElement("td");

    let text_links = document.createTextNode(
        String(i.toFixed(2)) + " " + wareSymbol[zahl_feld_1.value],
    );
    let text_rechts = document.createTextNode(
        String((Number(rate_feld.value) * i).toFixed(2)) +
        " " +
        wareSymbol[zahl_feld_2.value],
    );

    zelle_links.appendChild(text_links);
    zelle_rechts.appendChild(text_rechts);

    zeile_20_bis_100.appendChild(zelle_links);
    zeile_20_bis_100.appendChild(zelle_rechts);

    zeile_20_bis_100.classList.add("blau");

    tabellenkoerper.appendChild(zeile_20_bis_100);
  }

  // Tabelle: Zeilen 200-1000 (rot)
  for (let i = 200; i <= 1000; i = i + 100) {
    let zeile_200_bis_1000 = document.createElement("tr");

    let zelle_links = document.createElement("td");
    let zelle_rechts = document.createElement("td");

    let text_links = document.createTextNode(
        String(i.toFixed(2)) + " " + wareSymbol[zahl_feld_1.value],
    );
    let text_rechts = document.createTextNode(
        String((Number(rate_feld.value) * i).toFixed(2)) +
        " " +
        wareSymbol[zahl_feld_2.value],
    );

    zelle_links.appendChild(text_links);
    zelle_rechts.appendChild(text_rechts);

    zeile_200_bis_1000.appendChild(zelle_links);
    zeile_200_bis_1000.appendChild(zelle_rechts);

    zeile_200_bis_1000.classList.add("rot");

    tabellenkoerper.appendChild(zeile_200_bis_1000);
  }

  kommende_tabelle.appendChild(tabellekopf);
  kommende_tabelle.appendChild(tabellenkoerper);

  // Fußzeile der Tabelle
  let letzte_zeile = document.createElement("tr");
  let letzte_zelle = document.createElement("td");
  letzte_zelle.setAttribute("colspan", String(2));
  let letzte_text = document.createTextNode("Währungstabelle");
  letzte_zelle.appendChild(letzte_text);
  letzte_zeile.appendChild(letzte_zelle);
  tabellenkoerper.appendChild(letzte_zeile);

  // Alte Tabelle entfernen, neue einfügen
  const Eltern_alter_Tabelle = document.getElementById("section-table");
  const alter_Tabelle = Eltern_alter_Tabelle.lastElementChild;

  if (Eltern_alter_Tabelle.childElementCount > 1) {
    Eltern_alter_Tabelle.removeChild(alter_Tabelle);
    titel_Der_Tabelle.insertAdjacentElement("afterend", kommende_tabelle);
  } else {
    titel_Der_Tabelle.insertAdjacentElement("afterend", kommende_tabelle);
  }
}