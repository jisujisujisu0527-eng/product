#!/usr/bin/env python3
"""dailybible.uk — builds the per-worksheet pages at /worksheet/{slug}.

Every picture worksheet in worksheets-data.js gets its own static page:

    python3 scripts/build_share_pages.py

Cloudflare Pages serves worksheet/alive-together.html for /worksheet/alive-together,
so no routing rule is needed. The script rewrites every worksheet/{slug}.html and
the worksheets:start … worksheets:end block of sitemap.xml, and nothing else.
Run it after adding a worksheet to worksheets-data.js (and to sunday-school.html
and lang.js).
"""

import html
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, "worksheet")
SITE = "https://dailybible.uk"
TODAY = "2026-12-25"


# ------------------------------------------------------------------ sources

def load_array(path, name):
    """Reads `window.NAME = [...];` out of a data file."""
    src = open(path, encoding="utf-8").read()
    start = src.index("window.%s = [" % name) + len("window.%s = " % name)
    depth = 0
    for i in range(start, len(src)):
        if src[i] == "[":
            depth += 1
        elif src[i] == "]":
            depth -= 1
            if depth == 0:
                return json.loads(src[start:i + 1])
    raise ValueError("unterminated array in %s" % path)


def slug(text):
    s = re.sub(r"[^a-z0-9]+", "-", text.lower())
    return re.sub(r"-+", "-", s).strip("-")


def e(text):
    return html.escape(str(text), quote=True)


def short(text, limit):
    text = re.sub(r"\s+", " ", str(text)).strip()
    return text if len(text) <= limit else text[:limit - 1].rstrip() + "…"


# ------------------------------------------------------------------ pieces

def nav(active):
    groups = [
        ("navGroupRead", "Read", [
            ("/verse/", "navVerses", "Verses"),
            ("/wallpapers", "navWallpapers", "Wallpapers"),
            ("/blog", "navBlog", "Blog"),
        ]),
        ("navGroupTry", "Try", [
            ("/soul-match", "navSoulMatch", "Soul Match"),
            ("/bible-quiz", "navQuiz", "Bible Quiz"),
            ("/bible-people", "navPeople", "People"),
            ("/disciple-test", "navDisciples", "Disciple Test"),
            ("/puzzle", "navPuzzle", "Verse Puzzle"),
        ]),
        ("navGroupTogether", "Together", [
            ("/lanterns", "navLanterns", "Lantern Room"),
            ("/postcards", "navPostcards", "Postcards"),
            ("/community", "navCommunity", "Community"),
            ("/chat", "navPaulAI", "Paul AI"),
        ]),
        ("navGroupTeachers", "For teachers", [
            ("/sunday-school", "navSundaySchool", "Sunday School"),
        ]),
    ]
    lis = ['                    <li class="nav-plain"><a href="/" data-i18n="navHome">Home</a></li>']
    for gkey, glabel, items in groups:
        on = any(key == active for _, key, _ in items)
        lis.append('                    <li class="nav-group%s">' % (" is-active" if on else ""))
        lis.append('                        <details>')
        lis.append('                            <summary><span data-i18n="%s">%s</span></summary>' % (gkey, glabel))
        lis.append('                            <ul class="nav-sub">')
        for href, key, label in items:
            cls = ' class="active"' if key == active else ""
            lis.append('                                <li><a href="%s"%s data-i18n="%s">%s</a></li>' % (href, cls, key, label))
        lis.append('                            </ul>')
        lis.append('                        </details>')
        lis.append('                    </li>')
    return """    <header role="banner">
        <div class="container">
            <nav class="navbar" aria-label="Main Navigation" data-i18n-aria-label="aMainNav">
                <div class="nav-logo"><a href="/" class="nav-brand"><img class="nav-mascot" src="/images/favicon-mascot-64.png" width="30" height="30" alt="" aria-hidden="true" decoding="async"><span data-i18n="site_logo">British Daily Bible</span></a></div>
                <ul class="nav-links">
%s
                </ul>
                <div class="lang-switcher">
                    <button id="themeBtn" class="a11y-toggle theme-toggle" type="button" aria-pressed="false" aria-label="Dark mode" title="Dark mode" data-i18n-aria-label="aDarkOff"><span class="a11y-aa theme-icon" aria-hidden="true">🌙</span><span class="a11y-label" data-i18n="navDarkMode">Dark Mode</span></button>
                    <button id="largeTextBtn" class="a11y-toggle" type="button" aria-pressed="false" aria-label="Large text" title="Large text"><span class="a11y-aa" aria-hidden="true">Aa+</span><span class="a11y-label" data-i18n="navLargeText">Large Text</span></button>
                    <select class="lang-selector" id="lang-select" aria-label="Select Language" data-i18n-aria-label="aSelectLang">
                        <option value="en">EN</option><option value="ko">KO</option>
                    </select>
                </div>
            </nav>
        </div>
    </header>""" % "\n".join(lis)


FOOTER = """    <footer role="contentinfo">
        <div class="container">
            <p data-i18n="footer_rights">© 2026 British Daily Bible. Quiet faith for ordinary days.</p>
            <nav class="footer-links" aria-label="Footer" data-i18n-aria-label="aFooterNav">
                <a href="/soul-match" data-i18n="navSoulMatch">Soul Match</a>
                <a href="/postcards" data-i18n="navPostcards">Postcards</a>
                <a href="/lanterns" data-i18n="navLanterns">Lantern Room</a>
                <a href="/puzzle" data-i18n="navPuzzle">Verse Puzzle</a>
                <a href="/wallpapers" data-i18n="navWallpapers">Wallpapers</a>
                <a href="/verse/" data-i18n="navVerses">Verses</a>
                <a href="/new-year" data-i18n="navNewYear">New Year</a>
                <a href="/about" data-i18n="footerAbout">About Us</a>
                <a href="/privacy" data-i18n="footerPrivacy">Privacy Policy</a>
                <a href="/terms" data-i18n="footerTerms">Terms &amp; Conditions</a>
                <a href="mailto:support@dailybible.uk" data-i18n="footerContact">Contact Us</a>
            </nav>
            <nav class="footer-net" aria-label="Bible channels" data-i18n-aria-label="aBibleChannels">
                <span class="footer-net-label" data-i18n="footerNetLabel">Our Bible channels</span>
                <a href="https://blog.dailybible.uk" target="_blank" rel="noopener" data-i18n="footerNetBlog">Bible Reflections</a>
                <a href="https://www.youtube.com/@DailyBibleUK" target="_blank" rel="noopener" data-i18n="footerNetShorts">30s Bible Shorts</a>
            </nav>
            <p class="verse-source footer-source" data-i18n="ssSource">성경 본문: 개역한글(1961, 퍼블릭 도메인) · World English Bible British Edition(퍼블릭 도메인).</p>
        </div>
    </footer>"""

ANALYTICS = """    <!-- Google AdSense -->
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8260879821489900" crossorigin="anonymous"></script>
    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-5NEGEVBDK8"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-5NEGEVBDK8');
    </script>
    <script type="text/javascript">
        (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a]=c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "vksmkum9bc");
    </script>"""

BILINGUAL_BOOT = """    <script>
      // Pick the reader's language before the first paint: both languages are in
      // the HTML, and CSS shows the one data-lang names.
      try {
        var qlang = new URLSearchParams(window.location.search).get('lang');
        document.documentElement.dataset.lang = (qlang === 'ko' || qlang === 'en')
          ? qlang
          : (localStorage.getItem('userLang') === 'ko' ? 'ko' : 'en');
      } catch (e) {}
    </script>"""

SW_REGISTER = """    <script>
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/service-worker.js')
                    .catch(err => console.log('Service Worker registration failed:', err));
            });
        }
    </script>"""


def head(title, description, canonical, extra_head="", og_image="https://dailybible.uk/images/mascot-lantern.png"):
    return """<!DOCTYPE html>
<html lang="en-GB">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>%s</title>
    <meta name="description" content="%s">
    <meta name="author" content="British Daily Bible Team">
    <link rel="canonical" href="%s">

    <!-- Favicon -->
    <link rel="icon" type="image/png" sizes="64x64" href="/images/favicon-mascot-64.png">
    <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-mascot-32.png">
    <link rel="icon" type="image/x-icon" href="/favicon.ico">
    <link rel="apple-touch-icon" sizes="180x180" href="/images/apple-touch-icon-mascot-180.png">

    <!-- Social Media (Open Graph) -->
    <meta property="og:type" content="article">
    <meta property="og:url" content="%s">
    <meta property="og:title" content="%s">
    <meta property="og:description" content="%s">
    <meta property="og:image" content="%s">
    <meta property="og:locale" content="en_GB">
    <meta property="og:locale:alternate" content="ko_KR">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="%s">
    <meta name="twitter:description" content="%s">

    <!-- PWA Settings -->
    <link rel="manifest" href="/manifest.json">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="apple-mobile-web-app-title" content="Daily Bible">
    <meta name="theme-color" content="#B08968">

%s

    <!-- Styles & Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,600;1,400&family=Inter:wght@400;600;700&family=Noto+Serif+KR:wght@400;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/style.css?v=8.4">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" media="print" onload="this.media='all'">
%s
%s
    <script src="/lang.js?v=8.5"></script>
    <script src="/a11y.js?v=1.6" defer></script>
    <script src="/warmth.js?v=1.2" defer></script>
</head>""" % (e(title), e(description), e(canonical), e(canonical), e(title), e(description),
               e(og_image), e(title), e(description), ANALYTICS, extra_head, BILINGUAL_BOOT)


# ------------------------------------------------------------------ one worksheet

def worksheet_page(w, by_slug):
    s = w["slug"]
    url = "%s/worksheet/%s" % (SITE, s)
    title_en, title_ko = w["title"]["en"], w["title"]["ko"]
    desc_en, desc_ko = w["desc"]["en"], w["desc"]["ko"]
    tip_en, tip_ko = w["tip"]["en"], w["tip"]["ko"]
    passage_en, passage_ko = w["passage"]["en"], w["passage"]["ko"]
    age_en, age_ko = w["age"]["en"], w["age"]["ko"]

    verse = by_slug.get(w.get("verseSlug")) if w.get("verseSlug") else None
    has_verse = verse is not None

    page_title = "%s — Free Picture Worksheet | British Daily Bible" % title_en
    description = short(desc_en, 158)

    if has_verse:
        verse_block = """                <section class="wsp-verse" aria-labelledby="wsp-verse-title">
                    <h2 id="wsp-verse-title" data-i18n="wsPageVerseHeading">The verse for this worksheet</h2>
                    <blockquote class="wsp-verse-text">
                        <p class="i18n-en" lang="en">“%s”</p>
                        <p class="i18n-ko" lang="ko">“%s”</p>
                    </blockquote>
                    <p class="wsp-verse-ref"><span class="i18n-en">%s</span><span class="i18n-ko">%s</span></p>
                    <p class="wsp-verse-source"><span class="i18n-en">World English Bible, British Edition (public domain)</span><span class="i18n-ko">개역한글 (퍼블릭 도메인)</span></p>
                    <p class="wsp-verse-link"><a class="btn-outline" href="%s" data-i18n="wsPageVerseLink">Read this verse page</a></p>
                </section>""" % (
            e(verse["text"]), e(verse["textKo"]),
            e(verse["ref"]), e(verse["refKo"]),
            e(w["versePage"]))
    else:
        verse_block = """                <section class="wsp-verse" aria-labelledby="wsp-verse-title">
                    <h2 id="wsp-verse-title" data-i18n="wsPageAnyHeading">Fits any passage</h2>
                    <p class="wsp-any"><span class="i18n-en">This is an all-age worksheet, so you can use it with any Sunday message or Bible passage. Pick a verse from the verse library and print the sheet alongside it.</span><span class="i18n-ko">어느 본문에나 쓸 수 있는 만능 활동지예요. 말씀 보관함에서 본문을 고르고, 그 말씀에 맞춰 이 활동지를 함께 인쇄해 보세요.</span></p>
                    <p class="wsp-verse-link"><a class="btn-outline" href="/verse/" data-i18n="wsPageVerseLibrary">Open the verse library</a></p>
                </section>"""

    ld = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "%s — Free Picture Worksheet" % title_en,
        "url": url,
        "description": desc_en,
        "inLanguage": ["en-GB", "ko"],
        "isPartOf": {"@type": "WebSite", "name": "British Daily Bible", "url": SITE},
        "primaryImageOfPage": {"@type": "ImageObject", "url": SITE + w["image"]},
        "isAccessibleForFree": True,
        "license": "https://creativecommons.org/publicdomain/zero/1.0/",
        "about": {"@type": "Thing", "name": "%s Sunday school picture worksheet" % passage_en},
        "breadcrumb": {
            "@type": "BreadcrumbList",
            "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
                {"@type": "ListItem", "position": 2, "name": "Sunday School", "item": SITE + "/sunday-school"},
                {"@type": "ListItem", "position": 3, "name": title_en, "item": url},
            ],
        },
    }
    extra = """    <script type="application/ld+json">
%s
    </script>""" % json.dumps(ld, ensure_ascii=False, indent=2)

    crumb_ref = w["passage"]["en"] if has_verse else title_en

    body = """<body>
%s

    <main id="main-content" role="main">
        <div class="container">
            <nav class="vs-crumb" aria-label="Breadcrumb">
                <a href="/" data-i18n="navHome">Home</a><span aria-hidden="true">/</span>
                <a href="/sunday-school" data-i18n="navSundaySchool">Sunday School</a><span aria-hidden="true">/</span>
                <span><span class="i18n-en">%s</span><span class="i18n-ko">%s</span></span>
            </nav>

            <div class="wm-feed" data-live-feed role="status" aria-label="Reading now · 함께 읽는 지금"></div>

            <article class="wsp" data-worksheet-page="%s">
                <p class="wsp-label" data-i18n="wsPageLabel">Free low-ink picture worksheet</p>
                <h1 class="wsp-title"><span class="i18n-en">%s</span><span class="i18n-ko">%s</span></h1>
                <p class="wsp-meta">
                    <span class="i18n-en">%s · %s · 100%% free · copyright-free</span>
                    <span class="i18n-ko">%s · %s · 100%% 무료 · 저작권 프리</span>
                </p>

                <figure class="wsp-figure">
                    <a href="%s" target="_blank" rel="noopener" aria-label="Open the full-size worksheet">
                        <img src="%s" width="1055" height="1491" alt="%s">
                    </a>
                </figure>

                <div class="wsp-actions">
                    <button type="button" class="primary-btn ws-print" data-worksheet-print="%s" data-i18n="ssWsPrint">🖨️ Print</button>
                    <a class="btn-outline ws-save" href="%s" download="%s" data-i18n="ssWsSave">⬇️ Save the image</a>
                    <a class="btn-outline" href="/sunday-school" data-i18n="wsPageBack">← Back to Sunday school</a>
                </div>

%s

                <section class="wsp-note">
                    <h2 data-i18n="wsPageAboutHeading">About this worksheet</h2>
                    <p class="wsp-desc"><span class="i18n-en">%s</span><span class="i18n-ko">%s</span></p>
                    <p class="ws-tip"><span class="i18n-en">%s</span><span class="i18n-ko">%s</span></p>
                </section>

                <section class="wsp-qr" aria-labelledby="wsp-qr-title">
                    <img src="/assets/qr/sunday-school.png" width="150" height="150" loading="lazy" alt="QR code for dailybible.uk/sunday-school">
                    <div>
                        <h2 id="wsp-qr-title" data-i18n="wsPageQrTitle">The Sunday school lesson hub</h2>
                        <p data-i18n="wsPageQrNote">Scan for more free lessons and picture worksheets — every church, 100%% free.</p>
                        <p class="wsp-qr-url"><a href="/sunday-school">dailybible.uk/sunday-school</a></p>
                    </div>
                </section>
            </article>
        </div>
    </main>

%s

    <!-- Only this sheet is printed -->
    <div id="printSheet" aria-hidden="true"></div>

%s

    <script src="/sunday-school.js?v=27"></script>
</body>
</html>
""" % (
        nav("navSundaySchool"),
        e(crumb_ref), e(w["passage"]["ko"] if has_verse else title_ko),
        e(s), e(title_en), e(title_ko),
        e(passage_en), e(age_en), e(passage_ko), e(age_ko),
        e(w["image"]), e(w["image"]), e(title_en),
        e(w["image"]), e(w["image"]), e(w["download"]),
        verse_block,
        e(desc_en), e(desc_ko), e(tip_en), e(tip_ko),
        FOOTER, SW_REGISTER)

    return head(page_title, description, url, extra) + "\n\n" + body


# ------------------------------------------------------------------ sitemap

def update_sitemap(worksheets):
    path = os.path.join(ROOT, "sitemap.xml")
    src = open(path, encoding="utf-8").read()
    rows = ["  <!-- worksheets:start — generated by scripts/build_share_pages.py -->"]
    for w in worksheets:
        rows.append("  <url>\n    <loc>%s/worksheet/%s</loc>\n    <lastmod>%s</lastmod>\n"
                    "    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>"
                    % (SITE, w["slug"], TODAY))
    rows.append("  <!-- worksheets:end -->")
    block = "\n".join(rows)

    if "<!-- worksheets:start" in src:
        src = re.sub(r"  <!-- worksheets:start.*?<!-- worksheets:end -->", block, src, flags=re.S)
    else:
        src = src.replace("</urlset>", block + "\n</urlset>")
    open(path, "w", encoding="utf-8").write(src)


def main():
    worksheets = load_array(os.path.join(ROOT, "worksheets-data.js"), "WORKSHEETS")
    verses = load_array(os.path.join(ROOT, "verses.js"), "DAILY_VERSES")
    by_slug = {slug(v["ref"]): v for v in verses}

    os.makedirs(OUT, exist_ok=True)
    for w in worksheets:
        page = worksheet_page(w, by_slug)
        open(os.path.join(OUT, w["slug"] + ".html"), "w", encoding="utf-8").write(page)

    update_sitemap(worksheets)
    print("built %d worksheet pages + sitemap block" % len(worksheets))


if __name__ == "__main__":
    main()
