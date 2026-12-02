// Modifica qui le frasi: una per ogni giorno (1-24).
// Ogni giorno ha la frase che appare al click e, opzionalmente, un "hint" sul regalo.
export type DayContent = {
  message: string;
  gift?: string;
};

export const messages: Record<number, DayContent> = {
  1: { message: "Mi piace vederti lavorare e di conseguenza cercare di intromettermi", gift: "Regalo numero 1" },
  2: { message: "Ciò che ci circonda è lo specchio di se stessi, quindi voglio migliorarlo", gift: "Regalo numero 2" },
  3: { message: "E come i gatti, buttano dal tavolo gli oggetti, questo che cosa? Regalo numero 3", gift: "Regalo numero 3" },
  4: { message: "Prima volta che ci siamo visti, imbarazzo, profumo, oscurità, silenzio 🎁", gift: "Lo scoprirai sta sera" },
  5: { message: "Questo, è solo l'inizio del tuo avvento ❤️, Le foto rappresentano l'attimo? Oppure meglio viverlo? O entrambe? ", gift: "Ogni pezzo trovato in giro, rappresenta la nostra sinfonia, 🚗" },
  6: { message: "I piccoli gesti sono tutti unici, inauguriamo i tuoi momenti", gift: "Per te piccola mhhhh🥐 + sta sera" },
  7: { message: "Dato l'attimo, e avendolo anche vissuto, non sarebbe bello immortalarlo?", gift: "Regalo numero 5" },
  8: { message: "Il tuo ordinamento mi imbarazza 😳", gift: "Regalo numero 6" },
  9: { message: "Oggi mi sento dolce, dolce come un bacino ❤️", gift: "Regalo numero 7" },
  10: { message: "Una decorazione non si sa mai che compariranno dei fagioli magici", gift: "Regalo numero 8" },
  11: { message: "Per quando vuoi rilassarti 🎁", gift: "Regalo numero 9 - non usare miraccomando" },
  12: { message: "Nei momenti di giù, cerca di parlarmene e farti aiutarti, ci sarò", gift: "sdraiarti" },
  13: { message: "Voglio continuare a fare nuove esperienze", gift: "👨‍🍳" },
  14: { message: "La pianta prima di sbocciare si rinchiude", gift: "Regalo numero 10" },
  15: { message: "L'organizzazione non è mai troppa 😤", gift: "Regalo numero 11" },
  16: { message: "Come i pinguini portano le pietre a chi amano, non dimenticano anche quali pietre guardano", gift: "Regalo numero 12"},
  17: { message: "Ci vediamo topOHHHH", gift: "Regalo numero 13"},
  18: { message: "venerdì", gift: "Cena fuori??" },
  19: { message: "DA CAPIRE, forse troppe uscite, vedere calzini nel caso o cazzatine: Perchè non provare a darci altri attimi da vivere?", gift: "Scegli dove vuoi andare" },
  20: { message: "Bisogna imparare dai propri errori vero?", gift: "Tiramisù farinoso? O forse no? 🤔" },
  21: { message: "I cerchi nel grano ti stanno prendendo", gift: "Regalo numero 4 - pelle " },
  22: { message: "Ogni tanto bisognerebbe ricordare le proprie avventure e da cosa sono partite", gift: "La sinfonia potrebbe cambiare, ma non la melodia" },
  23: { message: "Una bella tazza di caffe servirebbe proprio per leggere la sera", gift: "Regalo Numero 14" },
  24: { message: "Cosa hai sempre voluto avere per noi 2?", gift: "Una bella casa? Di marzapane per caso??" },
};

// Password dell'area admin (protezione leggera lato client, vedi README).
export const ADMIN_PASSWORD = "gattini";
