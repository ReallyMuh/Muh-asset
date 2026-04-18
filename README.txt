MUH'S ASSETS - WEBSITE FOLDER
==============================

This folder gives you a full simple website starter with:
- index.html
- styles.css
- config.js
- script.js

IMPORTANT PRIVACY NOTE
----------------------
I am not sharing your Gmail, personal email, or payment details with anyone.
This folder contains placeholder values only.
You should paste your own info on your own computer and keep it private.

FILES
-----
1) index.html
   Main website page.

2) styles.css
   All design and layout styling.

3) config.js
   The main place to paste your own details.

4) script.js
   Handles demo buttons, buy buttons, search, and admin panel logic.

WHERE TO PUT YOUR INFO
----------------------

A) WEBSITE NAME
   File: config.js
   Line: 15
   Key: websiteName

B) YOUR DELIVERY / CONTACT EMAIL
   File: config.js
   Line: 16
   Key: contactEmail

C) YOUR ADMIN PASSWORD
   File: config.js
   Line: 17
   Key: adminPassword

D) YOUR PAYMENT LINK
   File: config.js
   Line: 18
   Key: paymentLink

   Example:
   paymentLink: "https://buy.stripe.com/your-real-link-here"

E) EACH ROBLOX DEMO LINK
   File: config.js
   Lines: 28, 40, 52
   Key: demoUrl

F) EACH FULL FILE / DOWNLOAD LINK
   File: config.js
   Lines: 31, 43, 55
   Key: fileLink

MOST IMPORTANT PAYMENT SPOT
---------------------------
File: script.js
Function: buyGame()
Around line: 85

That function is the button buyers click.
Right now it opens the paymentLink from config.js.

MOST IMPORTANT DELIVERY SPOT
----------------------------
File: script.js
Function: deliverFileMessage()
Around line: 111

That is the placeholder where your real email/file delivery logic should go
AFTER a verified payment.

VERY IMPORTANT SAFETY NOTE
--------------------------
This starter is static HTML/CSS/JS.
That means:
- it is good for layout and basic testing
- it is NOT enough for secure real payment verification by itself
- it should NOT send files just because the browser says payment worked

For a real secure live website, you need a backend that:
- verifies successful payment with Stripe or your provider
- then sends the file or download link
- keeps secrets off the frontend

HOW TO RUN
----------
Option 1:
- Put the folder on your computer
- Double click index.html

Option 2:
- Upload the whole folder to Netlify, Vercel, GitHub Pages, or your host

YOUR NEXT STEP
--------------
Open config.js first and replace all placeholder values with your own.
