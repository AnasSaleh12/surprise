# 💗 A Little Place for Malak

موقع رومانسي صغير مصنوع بحب — HTML + CSS + JavaScript فقط، بدون أي مكتبات أو frameworks.

```
malak-surprise/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/        ← (فاضي، للصور اللي بدك تضيفيها)
    └── music/         ← romantic.mp3
```

---

## 1) تشغيل الموقع على جهازك

**أسهل طريقة:** افتحي ملف `index.html` بالمتصفح (دبل كليك). يشتغل كل شي.

**أو عبر سيرفر محلي** (أفضل لاختبار الموسيقى):

```bash
cd malak-surprise
python3 -m http.server 8000
# ثم افتحي:  http://localhost:8000
```

> الخطوط (Cairo / Aref Ruqaa / Playfair Display / Poppins) بتيجي من Google Fonts، فبدها إنترنت.
> بدون إنترنت الموقع بيشتغل عادي بخط النظام.

---

## 2) الموسيقى 🎵

- ما في تشغيل تلقائي أبدًا. الموسيقى بتشتغل فقط لما تضغط زر ▶ بالزاوية (وفي زر كتم منفصل).
- الملف المستخدم: `assets/music/romantic.mp3`
- فيه ملف موسيقى هادئ جاهز (لحن صندوق موسيقى مولّد خصيصًا للمشروع).
- **لتغيير الأغنية:** حطي أي ملف MP3 باسم `romantic.mp3` مكان الملف الحالي. أو غيّري المسار بأول قسم "Music" بملف `script.js` (`MUSIC_SRC`).
- لو الملف مش موجود، الموقع بيشتغل بشكل كامل وبيختفي زر الموسيقى تلقائيًا.
- **انتبهي لحقوق النشر** لو بدك تستخدمي أغنية مشهورة. مواقع موسيقى مجانية: Pixabay Music, Free Music Archive.

## 3) الخلفية 🌙

الخلفية مبنية بالكامل بـ CSS (سماء ليلية، قمر، نجوم، غيوم، ورود)، فما بتحتاجي صور.

---

## 4) نشره مجانًا على GitHub Pages

1. أنشئي حساب على <https://github.com> (لو ما عندك).
2. اضغطي **New repository** ← سمّيه مثلًا `malak-surprise` ← اختاري **Public** ← **Create repository**.
3. اضغطي **uploading an existing file** وارفعي **محتويات** المجلد (`index.html`, `style.css`, `script.js`, ومجلد `assets`) ← **Commit changes**.

   أو من الطرفية:
   ```bash
   cd malak-surprise
   git init
   git add .
   git commit -m "A little place for Malak"
   git branch -M main
   git remote add origin https://github.com/USERNAME/malak-surprise.git
   git push -u origin main
   ```
4. من الـ repository: **Settings → Pages**.
5. تحت **Build and deployment** اختاري **Source: Deploy from a branch**، والـ Branch: **main** والمجلد **/ (root)** ← **Save**.
6. انتظري دقيقة أو اثنتين، وبيظهر الرابط:
   `https://USERNAME.github.io/malak-surprise/`

**نصيحة خصوصية:** الصفحة فيها `noindex` فمحركات البحث ما رح تفهرسها، لكن أي حدا معه الرابط بيقدر يفتحها. ابعتيه لملك بس 💗

---

## 5) تعديل النصوص

- نصوص الكروت: بملف `index.html` (خصائص `data-title` و `data-text`).
- المجاملات (22 جملة) ورسائل السر والخطوات: أعلى ملف `script.js` تحت **"02 Content"**.
- رسالة السر الكبيرة موجودة داخل `script.js` فقط، مش بالـ HTML، فما بتظهر لأي حدا قبل ما تضغط الزر.

## 6) ملاحظات تقنية

- متوافق مع iPhone / Android / تابلت / كمبيوتر (mobile-first).
- يدعم `prefers-reduced-motion` (بيقلل الحركات تلقائيًا).
- الجسيمات (قلوب، بتلات، نجوم) بتترسم على Canvas بحد أقصى للعدد عشان يضل الأداء سلس.
- أزرار قابلة للوصول عبر الكيبورد، و`Esc` بيسكّر النوافذ.
