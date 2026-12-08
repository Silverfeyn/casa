# Casa

The household app for our wall calendar and our phones: lists, cleaning plan, who has Odín, calendar.

- Open on a phone, install from Chrome (⋮ → Install app).
- It connects to the household data only through a QR code shown on the wall. No data, addresses or keys are stored in this repository.
- Same code as the wall (a Dragon Touch TM21 frame running our own page).

- Notifications (Odín, chores, lists) come from the household's own Google Apps Script through Firebase Cloud Messaging; each phone chooses which ones it wants.

QR codes: qrcode-generator 1.4.4 by Kazuhiko Arase (MIT licence).
Notifications: Firebase JavaScript SDK 11.10.0 (`firebase-app-compat.js`, `firebase-messaging-compat.js`), © Google LLC, Apache License 2.0.
