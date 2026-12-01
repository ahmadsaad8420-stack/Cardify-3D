# Cardify 3D Professional — QA Report (1 Dec 2026)

## ১০টি জনপ্রিয় সাইটের সাথে তুলনা
Canva, Adobe Express, VistaCreate, Visme, Fotor, Desygner, Shopify Business Card Maker, Business Card Land, Vistaprint/Moo, PosterMyWall।

| সাধারণ ফিচার | আগে | এখন |
|---|---|---|
| একাধিক ডিজাইন/টেমপ্লেট | ✗ (১টি) | ✓ ৩টি |
| ছবি / লোগো যোগ | ✗ | ✓ |
| QR কোড | ✗ | ✓ (vCard, স্ক্যান টেস্ট করা) |
| PNG ডাউনলোড | ✗ | ✓ |
| PDF / Print | ✓ | ✓ |
| মোবাইলে ব্যবহারযোগ্য | আংশিক | ✓ নিচে tab bar + sticky প্রিভিউ |
| ওয়াটারমার্ক নেই, ফ্রি | ✓ | ✓ |
| Cloud sync, হাজার টেমপ্লেট, ড্র্যাগ-ড্রপ, প্রিন্ট অর্ডার | ✗ | ✗ (ইচ্ছাকৃতভাবে বাদ: backend/ইন্টারনেট লাগবে) |

## এবার যে বাগ/সমস্যা ঠিক হয়েছে
1. মোবাইলে লাইভ প্রিভিউ ফর্মের একদম নিচে ছিল → এখন উপরে, স্ক্রল করলেও দেখা যায়।
2. মেনুর "Developer" কেটে যেত → নিচে ৫-ট্যাবের বার।
3. Back বাটন সাইট থেকে বের করে দিত → এখন প্রতিটি পেজের নিজস্ব URL (#create ইত্যাদি)।
4. ইনপুট 16px-এর কম (iOS-এ জুম হত), ছোট বাটন → ঠিক করা হয়েছে।
5. থিম বাটন মেনুর ভেতরে ছিল → হেডারে আলাদা।
6. হালকা রঙের accent-এ লেখা পড়া যেত না → স্বয়ংক্রিয় গাঢ়/সাদা লেখা।
7. CSP hash নতুন কোডের সাথে মিলিয়ে হালনাগাদ।
8. টেস্টে নিজের তৈরি একটা বাগও ধরা পড়ে সারানো হয়েছে (নিচের মেনু হেডারের পুরনো backdrop-filter-এ আটকে যাচ্ছিল)।

## Chromium (390×844 টাচ মোবাইল) টেস্ট: 20/20 পাস
রাউটিং ও Back, ছবি আপলোড, QR আঁকা ও decode, PNG ডাউনলোড, Save/Edit (ছবি+QR+ডিজাইনসহ), Backup export/import, নষ্ট storage, HTML ইনজেকশন লেখা হিসেবেই থাকে, সব পেজে horizontal scroll নেই, console error নেই।

## আপনাকে করতে হবে (এখানে সম্ভব হয়নি)
- আসল ফোনে (Android Chrome, iPhone Safari) এবং Firefox-এ একবার চালিয়ে দেখুন — এখানে শুধু Chromium-এ টেস্ট হয়েছে।
- QR কোড আপনার ফোনের ক্যামেরায় স্ক্যান করে দেখুন (ডিকোড টেস্ট পাস, কিন্তু আসল ক্যামেরা নয়)।
- বাংলা লেখা PNG-তে ঠিক আসছে কিনা দেখুন (ডিভাইসের ফন্টের উপর নির্ভর করে)।
- `source-project/` এ `npm install`, `npm run build`, `npm audit` চালিয়ে `package-lock.json` commit করুন।
- Privacy/Terms লেখা আপনার দেশের জন্য যাচাই করুন (বাণিজ্যিক ব্যবহারে)।

## সীমাবদ্ধতা
- ড্র্যাগ-ড্রপ এডিটর, কার্ডের পেছনের পাশ, PWA (CSP-র কারণে) নেই — পরবর্তী ভার্সনের কাজ।
- ছবি ২৫৬px JPEG করে রাখা হয়; LocalStorage ~5MB সীমায় ভরলে সেভ আটকে "Storage is full" দেখায়।


## Follow-up fixes (1 Dec 2026)
1. React Dashboard-এ JSON Backup Export এবং Import যোগ করা হয়েছে। Import Cardify 3D backup বা card-array গ্রহণ করে, card schema validate করে, duplicate ID বাদ দেয় এবং মোট ২০০ কার্ডের সীমা মানে।
2. Standalone HTML-এ Backup import-এর error message ১ MB থেকে সঠিক ৮ MB করা হয়েছে। পরিবর্তনের পর inline script-এর CSP SHA-256 hash পুনরায় গণনা করা হয়েছে।
3. এই পরিবেশে npm registry access timeout হওয়ায় dependency install, React TypeScript build এবং browser automation পুনরায় চালানো যায়নি। তাই নতুন React build-কে verified বলা হচ্ছে না; প্রকল্পে `npm install` ও `npm run build` চালানো বাকি।
