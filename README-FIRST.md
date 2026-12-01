# Cardify 3D — Professional

## চালানোর নিয়ম (কিছু install করতে হবে না)
1. ZIP extract করুন → `index.html` ডাবল-ক্লিক করুন (Chrome / Edge / Firefox / Safari / ফোনের ব্রাউজার)।
2. ইন্টারনেট, Node.js বা server লাগে না।

## GitHub Pages
Folder-এর ভেতরের সব ফাইল repository-র root-এ upload করুন → Settings → Pages → `main` / `(root)` → Save।

## কী কী আছে
- ৩টি কার্ড টাইপ (Business / Student ID / Employee ID) × ৩টি ডিজাইন (Modern / Minimal / Bold), accent color
- ছবি/লোগো আপলোড (ফোনেই ছোট করা হয়, কোথাও upload হয় না)
- QR কোড (Business card-এ vCard: স্ক্যান করলে ফোনে contact save হয়)
- PNG ডাউনলোড (1500 px), Print / PDF, Save / Edit / Delete, Backup Export / Import
- মোবাইল-ফার্স্ট: নিচে tab bar, স্ক্রল করলেও উপরে লাইভ প্রিভিউ, ৪৬px টাচ বাটন, Back বাটন কাজ করে
- Light/Dark থিম, keyboard focus, reduced-motion, কোনো নেটওয়ার্ক রিকোয়েস্ট নেই (CSP)

## প্রকাশের আগে
- Developer পেজ/footer-এ আপনার ইমেইল ও ফোন নম্বর public হবে — রাখবেন কিনা ঠিক করুন।
- Saved card ব্রাউজারের LocalStorage-এ থাকে (encrypted নয়) — সংবেদনশীল তথ্য দেবেন না।
- GitHub Pages-এ security headers বসানো যায় না; দরকার হলে Netlify/Vercel (`source-project/` এ config আছে)।
- `source-project/` পুরনো React/Vite সংস্করণ; এই নতুন `index.html` এর সব ফিচার তাতে নেই এবং সেটি `npm install && npm run build` দিয়ে আপনার পিসিতে টেস্ট করা হয়নি।

বিস্তারিত: `FINAL-QA-REPORT.md`
