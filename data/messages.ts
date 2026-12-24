// Modifica qui le frasi: una per ogni giorno (1-24).
// Ogni giorno ha la frase che appare al click e, opzionalmente, un "hint" sul regalo.
export type DayContent = {
  message: string;
  gift?: string;
};

export const messages: Record<number, DayContent> = {
  1: { message: "Mi piace vederti lavorare e di conseguenza cercare di intromettermi", gift: "Regalo numero 1" },
  2: { message: "Ciò che ci circonda è lo specchio di se stessi, quindi voglio migliorarlo", gift: "Regalo numero 2" },
  3: { message: "I cerchi nel grano ti stanno prendendo", gift: "Regalo numero 3 - pelle " },
  4: { message: "E come i gatti, buttano dal tavolo gli oggetti, questo che cosa?", gift: "Regalo numero 4" },
  5: { message: "Ogni tanto bisognerebbe ricordare le proprie avventure e da cosa sono partite", gift: "pomeriggio" },
  6: { message: "Questo, è solo l'inizio del tuo avvento ❤️, Le foto rappresentano l'attimo? Oppure meglio viverlo? O entrambe? ", gift: "Ogni pezzo trovato in giro, rappresenta la nostra sinfonia, 🚗" },
  7: { message: "Dato l'attimo, e avendolo anche vissuto, non sarebbe bello immortalarlo?", gift: "Regalo numero 5" },
  8: { message: "Pium Pium, ghighidi", gift: "Ittadakimasu" },  
  9: { message: "Il tuo ordinamento mi imbarazza 😳", gift: "Regalo numero 6" },
  10: { message: "Una decorazione non si sa mai che compariranno dei fagioli magici", gift: "Regalo numero 8" },
  11: { message: "Per quando vuoi rilassarti 🎁", gift: "Regalo numero 9 - non usare miraccomando" },
  12: { message: "Nei momenti di giù, cerca di parlarmene e farti aiutarti, ci sarò", gift: "sdraiarti" },
  13: { message: "Voglio continuare a fare nuove esperienze", gift: "👨‍🍳" },
  14: { message: "La pianta prima di sbocciare si rinchiude", gift: "Regalo numero 10" },
  15: { message: "L'organizzazione non è mai troppa 😤", gift: "Regalo numero 11" },
  16: { message: "Come i pinguini portano le pietre a chi amano, non dimenticano anche quali pietre guardano", gift: "Regalo numero 12"},
  17: { message: "Ci vediamo topOHHHH", gift: "Regalo numero 13"},
  18: { message: "Oggi mi sento dolce, dolce come un bacino ❤️", gift: "Regalo numero 7" },
  19: { message: "Bisogna imparare dai propri errori vero?", gift: "Tiramisù farinoso? O forse no? 🤔" },
  20: { message: "Ci sarà un bel viaggio nel tempo, e nell'oggettistica, non si sa mai che ci sarà una pagina di giornale", gift: "Ricordi felici" },
  21: { message: "E come il vento porta emozioni, la montagna un po' di pace", gift: "Rum di vetro da Cervinia - da usarlo con discrezione" },
  22: { message: "Una bella tazza di caffe servirebbe proprio per leggere la sera", gift: "Regalo Numero 14" },
  23: { message: "Il calendario è quasi finito, c'è bisogno di un refill", gift: "🎁 - arriverà il 24/25, vedrai" },
  24: { message: "Cosa hai sempre voluto avere per noi 2? Una casa?", gift: "Di marzapane per caso?? - per manodopera chiama, + serata falò"},
  25: { message: "Buon Natale ❤️, il mega regalo arriverà ma nel mentre", gift: "🎁" },
};

// Password dell'area admin (protezione leggera lato client, vedi README).
export const ADMIN_PASSWORD = "gattini";
