# GymFlow website

Source of **[khoatn1993.github.io](https://khoatn1993.github.io/)**, the website for
[GymFlow](https://play.google.com/store/apps/details?id=com.fitness.personal), a gym workout
log and tracker for Android.

GymFlow lets you plan workouts, log every set and see your progress. There is no account, and
your workout data stays on your phone.

<p align="center">
  <img src="img/01-session.jpg" width="200" alt="Logging a workout session">
  <img src="img/03-progress-chart.jpg" width="200" alt="Progress chart">
  <img src="img/05-plans.jpg" width="200" alt="Workout plans">
</p>

## Pages

| URL | File | What it is |
|---|---|---|
| [`/`](https://khoatn1993.github.io/) | [index.html](index.html) | Landing page: features, screenshots, Free vs Premium, FAQ |
| [`/privacy.html`](https://khoatn1993.github.io/privacy.html) | [privacy.html](privacy.html) | Privacy policy, the one linked from the Play listing |
| [`/terms.html`](https://khoatn1993.github.io/terms.html) | [terms.html](terms.html) | Terms of use |
| [`/app`](https://khoatn1993.github.io/app) | [app/index.html](app/index.html) | Short link that redirects to the Google Play listing |
| [`/app-ads.txt`](https://khoatn1993.github.io/app-ads.txt) | [app-ads.txt](app-ads.txt) | Authorized ad sellers for AdMob ([IAB app-ads.txt](https://iabtechlab.com/ads-txt/)), shared by GymFlow and Âm Lịch |
| [`/amlich-privacy/`](https://khoatn1993.github.io/amlich-privacy/) | [amlich-privacy/index.html](amlich-privacy/index.html) | Privacy policy of **Âm Lịch** (`com.khoatn.amlich`), Vietnamese and English on one page, self-contained (no `style.css`). Moved here from the old `amlich-privacy` repo, same URL |
| [`/dem-ngay-yeu/`](https://khoatn1993.github.io/dem-ngay-yeu/) | [dem-ngay-yeu/index.html](dem-ngay-yeu/index.html) | Privacy policy of **Đếm Ngày Yêu** (`com.khoatn.demngayyeu`), Vietnamese and English on one page, self-contained. Source: `docs/store/privacy/index.html` in the app repo |
| [`/dem-tru-yeu/`](https://khoatn1993.github.io/dem-tru-yeu/) | [dem-tru-yeu/index.html](dem-tru-yeu/index.html) | Privacy policy of the game **Đêm Trừ Yêu** (Demon Night, `com.khoatn.demtruyeu`), Vietnamese and English on one page, self-contained. Source: `docs/cua-hang/chinh-sach-rieng-tu.html` in the game repo |
| [`/dao-den-long/`](https://khoatn1993.github.io/dao-den-long/) | [dao-den-long/index.html](dao-den-long/index.html) | Privacy policy of the game **Đảo Đèn Lồng** (Lantern Isles, `com.khoatn.daodenlong`), Vietnamese and English on one page, self-contained. Source: `docs/cua-hang/chinh-sach-rieng-tu.html` in the game repo |

Every page is in English and Vietnamese. On the landing page, the EN / VI switch picks the
language. It starts from `?lang=vi`, then the visitor's last choice, then the browser language.
The policy pages have both languages on one page, with the Vietnamese text under `#vi`.

## How it is built

Plain static HTML and CSS. There is no build step, no framework and no JavaScript dependency.

- [index.html](index.html) carries its own styles and the small language-switch script inline.
- [style.css](style.css) styles the privacy and terms pages.
- [img/](img/) holds the app icon, the favicon, the social preview image (`og.jpg`) and the
  app screenshots.
- Fonts are Barlow and Barlow Condensed from Google Fonts, the same fonts the app uses.

## Run it locally

Any static file server works:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

GitHub Pages serves the default branch from the repository root. Push to it and the site
updates within a minute or two.

Keep these URLs stable. The Play Console and AdMob point at them:

- `privacy.html` is the privacy policy URL in GymFlow's Play listing.
- `amlich-privacy/` is the privacy policy URL in Âm Lịch's Play listing and its Premium screen.
- `app-ads.txt` must stay at the root of the developer website domain. Both apps list this
  domain as their developer website.

## Contact

GymFlow is published by Khoa Apps Studio. For support, email
[gymflow.app.help@gmail.com](mailto:gymflow.app.help@gmail.com).
