# 🧳 TravelPack Pro

Un'app web leggera per gestire le liste dei bagagli per i viaggi di famiglia.

## ✨ Caratteristiche
- **Liste di partenza**: per stagione (Inverno, Estate, Primavera, Autunno) più i moduli da combinare (Mare, Montagna/Neve, Città, Con il cane, Aereo, Auto lunga), senza doppioni.
- **Liste base modificabili**: dall'app (*⚙️ Modifica liste base*) o con *📌 Ricorda anche per i prossimi viaggi*.
- **Sezioni**: Lista (quella aperta), Viaggi, Nuova, Impostazioni. Su ogni categoria c'è il tasto **＋** per aggiungere un oggetto lì.
- **Chi sta facendo cosa**: con la famiglia collegata vedi quale lista ha aperto l'altro telefono e se la sta modificando.
- **Quantità**: automatiche in base ai giorni per calze, mutande, pannolini…; si cambiano toccando "x7".
- **Nascondi già presi**, **Annulla** dopo un'eliminazione, **Duplica** un viaggio con le spunte azzerate.
- **Famiglia**: con il *codice famiglia* i telefoni vedono le stesse liste e le spunte dell'altro in tempo reale.
- **Offline**: installabile sul telefono e utilizzabile senza rete.

## 👨‍👩‍👧 Liste condivise in famiglia (Firebase)
Usa **lo stesso progetto Firebase di MenuCasa e del Ricettario** (piano gratuito: accesso anonimo + Firestore), già configurato in `firebase-config.js`.
I viaggi stanno in `families/<codice famiglia>/viaggi` e le liste base personalizzate in `families/<codice famiglia>/travelpack/liste`: le regole di Firestore di MenuCasa coprono già questi percorsi, non serve toccare la console.

Nell'app: **Famiglia e telefoni** (in fondo)
- *Usa il codice di MenuCasa* (compare da solo se sul telefono c'è già MenuCasa o il Ricettario), oppure scrivi un codice e *Collega*;
- oppure *Crea un codice famiglia nuovo*;
- poi **Invia il link** all'altro telefono (una volta sola).

Ogni spunta aggiorna solo il suo oggetto, quindi si può fare la valigia in due contemporaneamente. Il codice famiglia è la chiave di accesso: tenetelo per voi.
Senza famiglia l'app funziona come prima, con i dati solo sul telefono; *Invia una copia* manda un link con dentro una copia della lista.

## 🚀 Come usarla
Apri l'app, inserisci meta e giorni, scegli stagione e moduli, premi **Genera lista** e inizia a spuntare gli oggetti!
