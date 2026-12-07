# Quiz unico — Embedded OS e Information System Security

Sito statico per esercitarsi con entrambe le materie da un'unica pagina. Non richiede installazioni, server applicativo, database o servizi a pagamento.

## Contenuto

- index.html, styles.css, app.js: interfaccia del quiz, senza dipendenze esterne.
- data/Embedded_OS_Architectures_2026-27_Part_1_1_questions.txt: copia byte per byte del TXT EOS fornito.
- data/information_system_security_questions.txt: copia byte per byte del TXT ISS fornito.
- .github/workflows/deploy.yml: pubblicazione automatica su GitHub Pages a ogni aggiornamento del branch main.

Le due materie si selezionano dal pannello a sinistra. Si può scegliere la sessione d'esame, il tipo di domanda e la lunghezza della sessione; si può anche ripassare solo ciò che è stato segnato. Il quiz conserva stato, appunti e risposte nell'archiviazione locale del browser, senza inviarli a un server.

Le domande con una chiave disponibile vengono corrette automaticamente. Per Embedded OS le chiavi provengono dal quiz Python fornito nella stessa cartella del TXT. I TXT non contengono chiavi di risposta. Information System Security si svolge quindi con autovalutazione, senza aggiungere soluzioni non presenti nei materiali. Le domande a risposta aperta usano sempre l'autovalutazione.

## Pubblicazione gratuita con GitHub Pages

GitHub Pages è disponibile gratuitamente per repository pubblici. Un repository pubblico rende visibili sul web anche i due file TXT inclusi nel pacchetto.

1. Estrai lo ZIP.
2. Crea su GitHub un repository pubblico vuoto, ad esempio quiz-unico.
3. Carica nel repository il contenuto della cartella estratta, mantenendo la struttura dei file e la cartella nascosta .github.
4. In GitHub apri **Settings → Pages** e scegli **GitHub Actions** come sorgente di pubblicazione.
5. Il workflow pubblica il sito dopo il caricamento sul branch main. L'indirizzo apparirà in **Settings → Pages** al termine della prima esecuzione.

Se vuoi provare il sito prima di pubblicarlo, apri la cartella con un server statico locale. Aprire index.html direttamente con doppio clic può impedire al browser di leggere i TXT, perché il quiz li carica via HTTP.

## Integrità dei file originali

SHA-256 dei TXT originali e delle copie incluse nello ZIP:

- Embedded OS: E71341B6F3FF3DB5419B7A3850F63F6FE84C5D2DA7311B90C9A86FF60B021E86
- Information System Security: 5B61439ABA9BE6E85D4B7DCB320FD4954A1FCAF4E570E524905A25E0681DCB30
