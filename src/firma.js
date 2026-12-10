// ================= ÚPRAVY TADY =================
// Přepisuj jen texty v uvozovkách. Uvozovky a čárky nech.
export const firma = {
  nazev: "Znalecká a inženýrská kancelář",
  zkratka: "Znalci.com",
  sro: "Znalecká a inženýrská kancelář, s.r.o.",
  ico: "282 15 150",
  osoba: "Ing. Jan Doležal",
  telefon: "602 472 872",
  telefonOdkaz: "+420602472872",
  pevna: "261 261 510",
  pevnaOdkaz: "+420261261510",
  email: "dolezal@znalci.com",
  adresa: "Pod Rovinou 655/11",
  mesto: "140 00 Praha 4 – Krč",
  odRoku: "1992",
};

export const sluzby = [
  { nazev: "Znalecké posudky staveb", text: "Posudky stavebních prací, vad a poruch staveb obytných, občanských, průmyslových i zemědělských." },
  { nazev: "Odhady cen nemovitostí", text: "Ocenění domů, bytů, pozemků a staveb pro banky, dědictví, darování, vklad do firmy, konkurzy i dražby." },
  { nazev: "Vady a reklamace", text: "Posouzení vad a poruch, ocenění škod a podklady pro reklamační řízení." },
  { nazev: "Spory investor × dodavatel", text: "Nezávislé posouzení provedených prací, rozpočtů a fakturace ve sporech mezi investory a dodavateli." },
  { nazev: "Koupě a prodej nemovitosti", text: "Prohlídka a dokumentace stavu nemovitosti před koupí nebo prodejem, ať víte, do čeho jdete." },
  { nazev: "Inspekce a poradenství", text: "Technický dozor, konzultace a poradenství při přípravě i realizaci stavby." },
];

// Ceník: UKÁZKOVÉ ceny, přepiš podle skutečného ceníku kanceláře.
export const cenik = [
  { polozka: "Odhad ceny bytu", cena: "od 4 500 Kč" },
  { polozka: "Odhad ceny rodinného domu", cena: "od 6 500 Kč" },
  { polozka: "Odhad pro dědické řízení / darování", cena: "od 3 500 Kč" },
  { polozka: "Prohlídka nemovitosti před koupí", cena: "od 5 000 Kč" },
  { polozka: "Znalecký posudek vad stavby", cena: "dle rozsahu" },
  { polozka: "Konzultace na místě", cena: "dle domluvy" },
];

export const postup = [
  { nazev: "Ozvete se", text: "Popíšete, co potřebujete a k jakému účelu. Poradíme, jaký typ posudku nebo odhadu je správný." },
  { nazev: "Cena a termín", text: "Řekneme Vám cenu předem a domluvíme termín prohlídky." },
  { nazev: "Prohlídka", text: "Nemovitost nebo stavbu prohlédneme, zdokumentujeme a vyžádáme potřebné podklady." },
  { nazev: "Posudek", text: "Vypracujeme posudek nebo odhad a vysvětlíme Vám jeho závěry." },
];

export const clenstvi = ["Asociace znalců ČR", "Komora soudních znalců ČR", "Česká komora odhadců majetku"];

export const dotazy = [
  { otazka: "Jaký je rozdíl mezi odhadem a znaleckým posudkem?", odpoved: "Odhad slouží hlavně pro banky a soukromé účely. Znalecký posudek je potřeba pro úřady a soudy, například u dědictví nebo sporu. Poradíme, který potřebujete." },
  { otazka: "Jak dlouho trvá vypracování?", odpoved: "Běžný odhad obvykle do několika dnů od prohlídky. U rozsáhlejších posudků termín domluvíme předem." },
  { otazka: "Jaké podklady budu potřebovat?", odpoved: "Typicky výpis z katastru, dokumentaci stavby nebo smlouvy. Přesný seznam Vám pošleme podle zakázky." },
  { otazka: "Pracujete i mimo Prahu?", odpoved: "Ano, po domluvě. Napište, kde se nemovitost nebo stavba nachází." },
  { otazka: "Co když je potřeba znalec z jiného oboru?", odpoved: "Spolupracujeme s nezávislými znalci z dalších oborů a zajistíme posudek i tam, kde je potřeba." },
];
// ================= KONEC ÚPRAV =================
