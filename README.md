# Quiz unico — Embedded OS e Information System Security

Sito statico per esercitarsi con entrambe le materie da un'unica pagina. Non richiede installazioni, server applicativo, database o servizi a pagamento.

## Contenuto

- index.html, styles.css, app.js: interfaccia del quiz, senza dipendenze esterne.
- data/Embedded_OS_Architectures_2026-27_Part_1_1_questions.txt: banca di domande EOS, non modificata in questo aggiornamento.
- data/information_system_security_questions.txt: TXT ISS con annotazioni AI-generated per le domande a scelta multipla e disclaimer incluso.
- data/solutions.js: risposte modello e motivazioni per le domande aperte e spiegazioni per quelle chiuse.
- .github/workflows/deploy.yml: pubblicazione automatica su GitHub Pages a ogni aggiornamento del branch main.

Le due materie si selezionano dal pannello a sinistra. Si può scegliere la sessione d'esame, il tipo di domanda e la lunghezza della sessione; si può anche ripassare solo ciò che è stato segnato. Il quiz conserva stato, appunti e risposte nell'archiviazione locale del browser, senza inviarli a un server.

Allenamento resta la modalità predefinita. Esame a tempo è un'opzione aggiuntiva con timer e correzione differita. Le chiavi EOS provengono dal quiz fornito; le risposte aggiunte al TXT ISS e i modelli/motivazioni in data/solutions.js sono generati con IA, non verificati dal docente. Per le domande aperte, confronta la tua risposta con il modello proposto.

## Pubblicazione gratuita con GitHub Pages

GitHub Pages è disponibile gratuitamente per repository pubblici. Un repository pubblico rende visibili sul web anche i due file TXT inclusi nel pacchetto.

1. Estrai lo ZIP.
2. Crea su GitHub un repository pubblico vuoto, ad esempio quiz-unico.
3. Carica nel repository il contenuto della cartella estratta, mantenendo la struttura dei file e la cartella nascosta .github.
4. In GitHub apri **Settings → Pages** e scegli **GitHub Actions** come sorgente di pubblicazione.
5. Il workflow pubblica il sito dopo il caricamento sul branch main. L'indirizzo apparirà in **Settings → Pages** al termine della prima esecuzione.

Se vuoi provare il sito prima di pubblicarlo, apri la cartella con un server statico locale. Aprire index.html direttamente con doppio clic può impedire al browser di leggere i TXT, perché il quiz li carica via HTTP.

## File delle domande e soluzioni

Il TXT di Embedded OS non è stato modificato in questo aggiornamento. Il TXT ISS conserva le domande originali e include righe AI-generated per le risposte chiuse, come richiesto. Le risposte modello in data/solutions.js sono suggerimenti generati con IA, non soluzioni ufficiali: controllale con il materiale del corso.
