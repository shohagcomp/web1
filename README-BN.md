# Shohag Computer Website

বাংলা ও English-সহ responsive shop website. GitHub Pages-এ host করা যাবে। Firebase Firestore দিয়ে products, services, gallery এবং shop settings সংরক্ষিত হবে; Firebase Authentication দিয়ে Admin login হবে।

## 1) Firebase সেটআপ

1. https://console.firebase.google.com/ এ একটি project তৈরি করুন।
2. Project settings → General → Your apps → Web app তৈরি করে config কপি করুন।
3. `firebase-config.js`-এ `YOUR_...` placeholder-গুলো নিজের config দিয়ে বদলান।
4. Build → Authentication → Sign-in method থেকে **Email/Password** enable করুন।
5. Authentication → Users থেকে admin email/password user তৈরি করুন।
6. Firestore Database তৈরি করুন।
7. Firestore → Rules-এ `firebase.rules` ফাইলের নিয়ম কপি করুন এবং `YOUR_ADMIN_EMAIL`-এর জায়গায় admin email দিন।
8. `admin.html` খুলে admin email/password দিয়ে login করুন।

**গুরুত্বপূর্ণ:** Firestore Rules-এ নিজের admin email বসানো বাধ্যতামূলক। Rules publish না করে public website-এ ব্যবহার করবেন না। Admin password কখনো HTML/JS ফাইলে লিখবেন না।

## 2) GitHub Pages প্রকাশ

1. GitHub-এ নতুন public repository তৈরি করুন, যেমন `shohag-computer`.
2. এই ZIP-এর সব ফাইল repository root-এ upload/commit করুন।
3. Repository → Settings → Pages → Deploy from a branch নির্বাচন করুন।
4. Branch `main`, folder `/ (root)` দিয়ে Save করুন।
5. GitHub প্রদত্ত Pages URL-এ website চালু হবে।

## 3) Admin Panel

`https://YOUR-USERNAME.github.io/YOUR-REPO/admin.html` থেকে Admin Panel খুলুন। এখান থেকে:
- ফোন, ঠিকানা, Facebook URL এবং Hero slideshow image URL বদলানো
- পণ্য ও সেবা যোগ করা
- পণ্য/সেবা/গ্যালারির item delete করা
- বাংলা ও English নাম এবং বিবরণ দেওয়া

## 4) ছবি ব্যবস্থাপনা

এই প্রাথমিক সংস্করণে ছবি URL দিয়ে যোগ করা হয়। ছবির public HTTPS URL ব্যবহার করুন। Firebase Storage upload সুবিধা আলাদা করে যুক্ত করা যেতে পারে।

## 5) Local preview

ES module ও Firebase ব্যবহারের কারণে `file://` দিয়ে না খুলে VS Code Live Server বা অন্য local web server দিয়ে চালান।

## Default content

প্রথমবার Firebase configure না করা অবস্থায় demo content দেখাবে। নিজের ফোন, ঠিকানা, Facebook এবং বাস্তব দোকানের ছবি Admin Panel থেকে যোগ করুন।
\n\n## Welcome Page\nওয়েবসাইট খুললে প্রথমেই “Welcome to Shohag Computer” দেখা যাবে। ব্যাকগ্রাউন্ডে Admin Panel-এর Settings থেকে দেওয়া ছবিগুলো স্বয়ংক্রিয়ভাবে প্রতি ৪.৫ সেকেন্ডে পরিবর্তন হবে।\n