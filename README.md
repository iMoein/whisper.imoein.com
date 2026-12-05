<div align="center">

<img src="public/images/icon.png" width="100" alt="Whisper Local">

# Whisper Local

**Speech to text. Make it yours.**

A free, open-source transcription and editing studio for Apple Silicon.

[Official website](https://whisper.imoein.com/en/) · [Download for Mac](https://github.com/iMoein/whisper-local/releases/latest) · [Source code](https://github.com/iMoein/whisper-local) · [Feedback](https://github.com/iMoein/whisper-local/issues)

[فارسی](#fa)

![Whisper Local transcript studio](public/images/whisper-editor-en.webp)

</div>

## Turn recordings into useful text

From lectures and interviews to research and content production, Whisper Local brings transcription, audio playback and text review into one native macOS workspace. Work with your recordings without sending them to a cloud transcription service.

- Convert audio and video speech to editable, timestamped text.
- Listen to the original audio, revise segments and mark them as approved.
- Follow the transcript as audio plays, with synchronized segment highlighting.
- Save your progress and resume unfinished transcription projects.
- Export clean text or timestamped subtitles in TXT and SRT.
- Choose from compatible Whisper models and monitor local resource usage.
- Use Persian or English interface layouts, independently of speech language.
- Learn from reviewed corrections with local Adaptive Engine V2; no automatic replacement or Whisper weight training.
- Review timed words, control audio in the segment mini-player, and save and edit the next segment.
- Choose Native DSP, DeepFilterNet 3 or experimental Hybrid enhancement and compare audio and text before/after.

## Designed for privacy and control

Once a speech model is downloaded and prepared, transcription takes place on your Mac. No account or cloud transcription subscription is required. Model downloads and update checks use the internet; recordings and transcripts are not uploaded for transcription.

![Whisper Local model library](public/images/whisper-models-en.webp)

## Get Whisper Local

The application is free to download from [GitHub Releases](https://github.com/iMoein/whisper-local/releases/latest). The current build targets Apple Silicon and macOS 14 or later. The runtime is bundled; Python, FFmpeg and Homebrew are not required. The installer is not yet notarized by Apple. See the [installation guide](https://github.com/iMoein/whisper-local#install) for details.

This repository is the official product website. Visit the [application repository](https://github.com/iMoein/whisper-local) for source code, releases, licensing and contributions.

---

<a id="fa"></a>

<div dir="rtl">

# ویسپر لوکال

**از گفتار به متن. از متن به نتیجه.**

استودیوی رایگان و متن‌باز تبدیل صوت و ویدیو به متن، ویرایش و بازبینی گفتار برای مک‌های Apple Silicon.

[وب‌سایت رسمی](https://whisper.imoein.com/) · [دانلود آخرین نسخه](https://github.com/iMoein/whisper-local/releases/latest) · [سورس برنامه](https://github.com/iMoein/whisper-local) · [ارسال بازخورد](https://github.com/iMoein/whisper-local/issues)

![استودیوی رونویسی ویسپر لوکال](public/images/whisper-editor-fa.webp)

## از فایل صوتی تا متن نهایی

ویسپر لوکال برای دانشجویان، پژوهشگران، تولیدکنندگان محتوا و افرادی طراحی شده که با گفتار ضبط‌شده کار می‌کنند. فایل صوتی یا ویدیویی خود را به متن تبدیل کنید، بخش‌های مختلف را بشنوید و متن را در همان برنامه ویرایش و تایید کنید.

- رونویسی گفتار با زمان‌بندی قطعات و نمایش زنده پیشرفت
- بازبینی و تایید مستقل بخش‌های متن
- پیمایش و نمایش متن همگام با پخش صوت
- ذخیره پروژه و ادامه کار در زمان دیگر
- خروجی متن یکپارچه و زیرنویس زمان‌دار TXT و SRT
- مدیریت مدل‌ها و پایش مصرف منابع مک
- رابط فارسی راست‌چین و انگلیسی چپ‌چین
- موتور تطبیقی نسل دوم برای یادگیری اصلاحات محلی، بدون جایگزینی خودکار یا آموزش مجدد وزن Whisper
- مینی‌پلیر و زمان کلمات، پیشرفت بازبینی و ذخیره و ویرایش قطعه بعدی
- بهبود صدا با Native DSP، DeepFilterNet 3 و Hybrid آزمایشی و مقایسه نمونه

## حریم خصوصی و آزادی انتخاب

پس از دریافت و آماده‌سازی مدل، پردازش روی دستگاه انجام می‌شود. نیازی به حساب کاربری یا اشتراک سرویس ابری رونویسی نیست. برای دریافت مدل و بررسی نسخه جدید، اینترنت لازم است؛ صوت و متن برای رونویسی به سرور ارسال نمی‌شوند.

![مانیتورینگ منابع مک](public/images/whisper-monitor-fa.webp)

## دریافت برنامه

[آخرین نسخه را از GitHub دانلود کنید](https://github.com/iMoein/whisper-local/releases/latest). نسخه فعلی برای Apple Silicon با هدف سازگاری macOS 14 به بعد ساخته شده و موتور اجرایی آن همراه برنامه است؛ به نصب Python، FFmpeg یا Homebrew نیاز ندارد. فایل نصب هنوز تایید Notarization اپل ندارد. [راهنمای فارسی نصب](https://github.com/iMoein/whisper-local/blob/main/README.fa.md) را مطالعه کنید.

این مخزن متعلق به وب‌سایت رسمی محصول است. سورس برنامه، مجوز Apache 2.0، انتشارها و گزارش مشکلات در [مخزن اصلی برنامه](https://github.com/iMoein/whisper-local) در دسترس هستند.

تولید و توسعه در **[imoein.com](https://imoein.com/)**

</div>

## Website development and validation

The bilingual product landing uses React/Vite, local Vazirmatn Variable WOFF2
subsets (Fontsource 5.3.0, OFL), shared 43 px control geometry and responsive
layout. HTML is prerendered for both locales with canonical/hreflang, metadata,
SoftwareApplication JSON-LD and an image sitemap. Product claims are grounded
in the released application; no fabricated ratings or recognition benchmarks.

Run \`npm ci\`, \`npm run build\` and \`npm run test:seo\`. The browser QA uses
Node 22+ and Chrome via CDP. Serve \`dist\` on port 4193 and run
\`node scripts/browser-qa.mjs\` (optional \`CHROME_BIN\`, \`QA_URL\` and \`QA_OUT\`).
It checks 18 viewport widths from 320 to 1920 CSS pixels in both languages and
themes, geometry, gallery navigation, theme persistence and browser exceptions.
This is Chromium regression coverage, not a Lighthouse score or exhaustive
cross-browser accessibility certification.
