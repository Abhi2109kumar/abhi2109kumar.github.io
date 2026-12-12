<div align="center">

# Abdelrahman Khamis

**Software engineer** · inventory and sales systems, and financial reporting

[Live site](https://burnmywallet.github.io/) · [GitHub](https://github.com/burnmywallet) · [Email](mailto:ujarangel@gmail.com) · [WhatsApp](https://wa.me/201286187173)

![React](https://img.shields.io/badge/React-18-149ECA?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?style=flat-square&logo=framer&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-24292F?style=flat-square&logo=github&logoColor=white)

<img src="docs/preview.jpg" alt="Portfolio site preview" width="100%" />

</div>

---

## نبذة

موقع شخصي ثابت (static) لعبد الرحمن خميس. عربي وإنجليزي بواجهة واحدة، أربعة ثيمات، واتجاه RTL/LTR كامل. مبني بـ React وVite وTailwind، والحركة بـ Framer Motion، ومنشور على GitHub Pages.

## الستاك

- **React 18** — الأقسام كومبوننتس مستقلة، والحالة كلها في `App.jsx`.
- **Vite 5** — بناء سريع، والناتج مجلد `dist` جاهز للنشر كملفات ثابتة.
- **Tailwind CSS 3** — التخطيط والمسافات؛ الألوان في متغيرات CSS عشان الثيمات.
- **Framer Motion** — ظهور الأقسام، تبديل المشاريع، عدّادات الأرقام، وقائمة الثيمات.
- **GitHub Pages** — استضافة مجانية من الفرع `main`، بدون سيرفر ولا قاعدة بيانات.

## الصفحات

الموقع مش صفحة واحدة: كل قسم صفحة مستقلة بلينك واسم ووصف خاص بيها.

- `/` **الرئيسية** — الهيرو، وقائمة الأنظمة الثلاثة بروابط صفحاتها، ودعوة للتواصل.
- `/work/` **المشاريع** — فلتر حسب المنصة، وبطاقة لكل نظام فيها هدفه وأرقامه.
- `/work/logistox/` · `/work/stock-movement/` · `/work/dar-analytics/` — صفحة لكل نظام: الهدف، والإسهام، والمميزات، والأرقام.
- `/stack/` **التقنيات والأرقام** — المهارات والأرقام المقاسة على الكود.
- `/about/` **نبذة** — طريقة العمل، والتخصصات الثلاثة، والأنظمة بترتيب بنائها.
- `/contact/` **تواصل** — واتساب، وبريد إلكتروني، ونموذج يفتح برنامج البريد.

كل صفحة بتتولد كملف `index.html` مستقل في `dist`، فالدخول المباشر للرابط والريفريش بيشتغلوا على GitHub Pages من غير سيرفر. و`404.html` بيرجّع الزائر لصفحة داخل الموقع، و`sitemap.xml` فيه كل اللينكات.

## التشغيل محليًا

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # dist/
npm run preview   # معاينة ناتج البناء
```

Node 20 أو أحدث.

## البناء والنشر

- `npm run build` ينتج `dist/` كملفات ثابتة، والنشر على GitHub Pages مباشرة.
- الصور الثابتة في `public/assets` (`portrait.jpg`، و`share.jpg` لصورة المشاركة 1200×630).
- الصفحة بتحترم `BASE` في `vite.config.js`، فتقدر تنشرها على الجذر أو على مسار فرعي.

## هيكل المشروع

```text
.
├── index.html            # meta و SEO والخطوط
├── src
│   ├── App.jsx           # الأقسام والكومبوننتس وحالة اللغة والثيم
│   ├── content.js        # كل النصوص، عربي وإنجليزي جنب بعض
│   └── index.css         # الثيمات الأربعة والأنماط
├── public/assets         # portrait.jpg · share.jpg
└── docs/preview.jpg      # صورة المعاينة اللي فوق
```

## المحتوى والثيمات

- كل نص في `src/content.js`، وكل جملة عربية جانبها نسخة إنجليزية بنفس المعنى.
- مفيش أرقام أو إنجازات مش موثقة. الأرقام (194 نقطة API و31 جدول و25 تقرير في Logistox، و34 صفحة إدارة و8 نقاط API و9 جداول في Dar Analytics) من فحص الكود نفسه.
- الثيمات: `midnight` و`obsidian` و`light` و`warm`. الاختيار بيتخزن في المتصفح، وأول زيارة بتاخد إعداد النظام.

## التواصل

- واتساب: [+20 128 618 7173](https://wa.me/201286187173)
- إيميل: [ujarangel@gmail.com](mailto:ujarangel@gmail.com)
- جيت هب: [github.com/burnmywallet](https://github.com/burnmywallet)

---

## About

A static personal site for Abdelrahman Khamis. One interface in Arabic and English, four themes, full RTL/LTR support. Built with React, Vite and Tailwind, animated with Framer Motion, deployed on GitHub Pages.

## Stack

- **React 18** — each section is its own component; all state lives in `App.jsx`.
- **Vite 5** — fast builds, and `dist/` ships as plain static files.
- **Tailwind CSS 3** — layout and spacing; colours live in CSS variables so themes can swap them.
- **Framer Motion** — section reveals, project switching, number counters and the theme menu.
- **GitHub Pages** — free hosting from `main`, no server and no database.

## Pages

The site is not one long page: every section has its own URL, title and description.

- `/` **Home** — hero, the three systems as links to their pages, and a contact prompt.
- `/work/` **Work** — a platform filter and one card per system with its objective and figures.
- `/work/logistox/` · `/work/stock-movement/` · `/work/dar-analytics/` — one page per system: objective, contribution, features and numbers.
- `/stack/` **Stack and numbers** — skills and the figures measured on the code.
- `/about/` **About** — how I work, the three specialties, and the systems in the order I built them.
- `/contact/` **Contact** — WhatsApp, email, and a form that opens your mail app.

Each page is written as its own `index.html` in `dist`, so a direct visit or a refresh works on GitHub Pages with no server. `404.html` sends visitors back into the site, and `sitemap.xml` lists every URL.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # dist/
npm run preview   # preview the build
```

Node 20 or newer.

## Build and deploy

- `npm run build` writes `dist/` as static files that deploy straight to GitHub Pages.
- Static images live in `public/assets` (`portrait.jpg`, and `share.jpg`, the 1200×630 share card).
- The build honours `BASE` in `vite.config.js`, so it can be served from the root or a sub-path.

## Project structure

```text
.
├── index.html            # meta, SEO and fonts
├── src
│   ├── App.jsx           # sections, components, language and theme state
│   ├── content.js        # every string, Arabic and English side by side
│   └── index.css         # the four themes and the styles
├── public/assets         # portrait.jpg · share.jpg
└── docs/preview.jpg      # the preview image above
```

## Content and themes

- All copy lives in `src/content.js`; every Arabic line has an English twin with the same meaning.
- No undocumented numbers or achievements. The figures (194 API endpoints, 31 tables and 25 reports in Logistox; 34 admin pages, 8 API endpoints and 9 tables in Dar Analytics) come from reading the code itself.
- Themes: `midnight`, `obsidian`, `light` and `warm`. The choice is stored in the browser, and a first visit follows the system setting.

## Contact

- WhatsApp: [+20 128 618 7173](https://wa.me/201286187173)
- Email: [ujarangel@gmail.com](mailto:ujarangel@gmail.com)
- GitHub: [github.com/burnmywallet](https://github.com/burnmywallet)
