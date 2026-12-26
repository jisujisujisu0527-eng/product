#!/usr/bin/env python3
"""dailybible.uk — builds the per-verse pages and the verse library.

Every verse in verses.js gets its own static page at /verse/{slug}:

    python3 scripts/build_verses.py

Cloudflare Pages serves verse/psalm-130-5.html for /verse/psalm-130-5, so no
routing rule is needed. The script rewrites verse/index.html, every
verse/{slug}.html, and the verses:start … verses:end block of sitemap.xml, and
nothing else. Run it after adding a verse to verses.js or a wallpaper to
wallpapers-data.js.
"""

import html
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, "verse")
SITE = "https://dailybible.uk"
TODAY = "2026-12-26"


# ------------------------------------------------------------------ sources

def load_array(path, name):
    """Reads `window.NAME = [...];` out of a data file. The arrays are written
    as JSON, so a bracket match plus json.loads is enough and no JS runtime is
    needed on the build machine."""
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


# ------------------------------------------------------------------ pieces

def nav(active):
    # Same four menu groups as every other page (see the static HTML): Read,
    # Try, Together, For teachers. The group holding the current page opens
    # marked as active, and so does the page itself.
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
            <p class="verse-source footer-source" data-i18n="verseSourceDaily">Scripture: World English Bible, British Edition (public domain)</p>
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
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "vksmkum9bc");
    </script>"""

BILINGUAL_BOOT = """    <script>
      // Pick the reader's language before the first paint: both languages are in
      // the HTML, and CSS shows the one data-lang names. ?lang=ko / ?lang=en wins.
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
    <script src="/lang.js?v=8.6"></script>
    <script src="/a11y.js?v=1.6" defer></script>
    <script src="/warmth.js?v=1.2" defer></script>
    <script src="/verse-wall.js?v=1.2" defer></script>
</head>""" % (e(title), e(description), e(canonical), e(canonical), e(title), e(description),
               e(og_image), e(title), e(description), ANALYTICS, extra_head, BILINGUAL_BOOT)


# ------------------------------------------------------------------ one verse

def verse_page(v, index, verses, wallpapers):
    s = slug(v["ref"])
    ref, ref_ko = v["ref"], v["refKo"]
    reflection, reflection_ko = v["reflection"], v["reflectionKo"]
    prayer, prayer_ko = v["prayer"], v["prayerKo"]
    url = "%s/verse/%s" % (SITE, s)

    wallpaper = next((w for w in wallpapers if w.get("versePage") == "/verse/" + s), None)
    wallpaper_href = "/wallpapers#" + wallpaper["id"] if wallpaper else "/wallpapers"

    # Three more verses that suit the same mood, walking forward through the list
    # so every page links onward without needing a hand-kept map.
    mood = (v.get("moods") or ["grateful"])[0]
    related = []
    step = 1
    while len(related) < 3 and step < len(verses):
        cand = verses[(index + step) % len(verses)]
        if cand is not v and mood in (cand.get("moods") or []) and len(related) < 3:
            related.append(cand)
        step += 1
    if len(related) < 3:
        for step in range(1, len(verses)):
            cand = verses[(index + step) % len(verses)]
            if cand is not v and cand not in related:
                related.append(cand)
            if len(related) >= 3:
                break

    prev_v = verses[(index - 1) % len(verses)]
    next_v = verses[(index + 1) % len(verses)]

    def related_card(w):
        ws = slug(w["ref"])
        return ('                    <a href="/verse/%s">'
                '<span class="r-ref"><span class="i18n-en">%s</span><span class="i18n-ko">%s</span></span>'
                '<span class="r-text"><span class="i18n-en">%s</span><span class="i18n-ko">%s</span></span></a>'
                % (ws, e(w["ref"]), e(w["refKo"]),
                   e(short(w["reflection"], 90)), e(short(w["reflectionKo"], 60))))

    description = "%s — %s Read the verse in Korean and English, with a short reflection and a prayer." % (
        ref, reflection)
    title = "%s — Verse Page | British Daily Bible" % ref

    ld = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "%s — Verse Page" % ref,
        "url": url,
        "inLanguage": ["en-GB", "ko"],
        "isPartOf": {"@type": "WebSite", "name": "British Daily Bible", "url": SITE},
        "mainEntity": {
            "@type": "Quotation",
            "text": v["text"],
            "citation": ref,
            "inLanguage": "en",
            "about": {"@type": "Thing", "name": "Bible"},
        },
        "breadcrumb": {
            "@type": "BreadcrumbList",
            "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
                {"@type": "ListItem", "position": 2, "name": "Verses", "item": SITE + "/verse/"},
                {"@type": "ListItem", "position": 3, "name": ref, "item": url},
            ],
        },
    }
    extra = """    <script type="application/ld+json">
%s
    </script>""" % json.dumps(ld, ensure_ascii=False, indent=2)

    body = """<body>
%s

    <main id="main-content" role="main">
        <div class="container">
            <nav class="vs-crumb" aria-label="Breadcrumb">
                <a href="/" data-i18n="navHome">Home</a><span aria-hidden="true">/</span>
                <a href="/verse/" data-i18n="navVerses">Verses</a><span aria-hidden="true">/</span>
                <span><span class="i18n-en">%s</span><span class="i18n-ko">%s</span></span>
            </nav>

            <div class="wm-feed" data-live-feed role="status" aria-label="Reading now · 함께 읽는 지금"></div>

            <article class="vs-page">
                <p class="vs-label" data-i18n="vsLabel">One verse</p>
                <h1 class="vs-ref" id="verse-ref"><span class="i18n-en">%s</span><span class="i18n-ko">%s</span></h1>

                <div class="vs-block">
                    <blockquote class="vs-verse-text" id="verse-text">
                        <p class="i18n-en" lang="en">“%s”</p>
                        <p class="i18n-ko" lang="ko">“%s”</p>
                    </blockquote>
                    <p class="vs-verse-source" data-i18n="verseSourceDaily">Scripture: World English Bible, British Edition (public domain)</p>
                </div>

                <div class="vs-note">
                    <article>
                        <h2 data-i18n="vsReflection">Reflection</h2>
                        <p id="verse-reflection"><span class="i18n-en">%s</span><span class="i18n-ko">%s</span></p>
                    </article>
                    <article>
                        <h2 data-i18n="vsPrayer">Prayer</h2>
                        <p id="todayPrayer"><span class="i18n-en">%s</span><span class="i18n-ko">%s</span></p>
                    </article>
                </div>

                <div class="vs-actions">
                    <a class="primary-btn" href="%s" data-i18n="vsWallpaper">Get the wallpaper</a>
                    <button id="listenVerseBtn" class="btn-outline listen-btn" type="button" aria-pressed="false">
                        <span class="listen-icon" aria-hidden="true">🔊</span> <span class="listen-label" data-i18n="verseListen">Listen</span>
                    </button>
                    <a class="btn-outline" href="/bible-quiz" data-i18n="vsQuiz">Bible quiz</a>
                    <a class="btn-outline" href="/sunday-school" data-i18n="vsSundaySchool">Sunday school</a>
                    <button id="copyVerseBtn" class="btn-outline" type="button" data-i18n="vsCopy">Copy this verse link</button>
                </div>

                <!-- 이 말씀 앞에서: 아멘 · 힘 얻었어요 · 한 줄 묵상 -->
                <section class="vw-wrap" id="verseWall" data-verse-wall="%s">
                    <div class="vw-head">
                        <h2 class="classic-serif" data-i18n="vwTitle">Standing at this verse</h2>
                    </div>
                    <p class="vw-sub" data-i18n="vwSub">Quiet marks and one-liners from people who have stood here. Tap one, or leave a line of your own.</p>
                    <div class="vw-reactions">
                        <button type="button" class="vw-react" data-reaction="amen" aria-pressed="false"><span data-i18n="vwAmen">Amen</span> <span class="vw-count" data-count="amen">–</span></button>
                        <button type="button" class="vw-react" data-reaction="heart" aria-pressed="false"><span data-i18n="vwHeart">That helped me</span> <span class="vw-count" data-count="heart">–</span></button>
                    </div>
                    <div class="vw-notes" id="vwNotes"></div>
                    <form class="wm-form" id="vwForm" onsubmit="return false;">
                        <textarea id="vwText" rows="2" maxlength="200" data-i18n-placeholder="vwNotePh" placeholder="e.g. This one line was enough for today."></textarea>
                        <div class="wm-form-row">
                            <input type="text" id="vwName" maxlength="24" autocomplete="off" data-i18n-placeholder="vwNoteName" placeholder="Name (optional)">
                            <button type="button" id="vwBtn" class="primary-btn" data-i18n="vwNoteBtn">Leave the line</button>
                        </div>
                        <p class="wm-status" id="vwStatus" role="status" aria-live="polite"></p>
                    </form>
                </section>

                <section class="vs-more" aria-labelledby="vs-more-title">
                    <h2 id="vs-more-title" data-i18n="vsRelated">Read next</h2>
                    <div class="vs-related">
%s
                    </div>
                    <nav class="vs-pager">
                        <a href="/verse/%s">← <span data-i18n="vsPrev">Previous verse</span> · <span class="i18n-en">%s</span><span class="i18n-ko">%s</span></a>
                        <a class="pager-next" href="/verse/%s"><span data-i18n="vsNext">Next verse</span> · <span class="i18n-en">%s</span><span class="i18n-ko">%s</span> →</a>
                    </nav>
                    <p class="vs-pager"><a href="/verse/" data-i18n="vsAllVerses">See all verses</a></p>
                </section>
            </article>
        </div>
    </main>

%s

    <div id="dv-toast" class="toast" role="status" aria-live="polite"></div>

    <script>
    (function () {
        var btn = document.getElementById('copyVerseBtn');
        if (!btn) return;
        btn.addEventListener('click', function () {
            var lang = document.documentElement.getAttribute('data-lang') === 'ko' ? 'ko' : 'en';
            var text = (lang === 'ko' ? '%s ' : '%s ') + window.location.href;
            var done = function () {
                var toast = document.getElementById('dv-toast');
                if (!toast) return;
                var dict = window.BDB_I18N && window.BDB_I18N[lang];
                toast.textContent = (dict && dict.vsCopied) || 'Link copied.';
                toast.classList.add('show');
                setTimeout(function () { toast.classList.remove('show'); }, 2600);
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(done).catch(done);
            } else {
                done();
            }
        });
    })();
    </script>

%s
</body>
</html>
""" % (nav("navVerses"), e(ref), e(ref_ko), e(ref), e(ref_ko), e(v["text"]), e(v["textKo"]),
       e(reflection), e(reflection_ko), e(prayer), e(prayer_ko),
       wallpaper_href, s,
       "\n".join(related_card(w) for w in related),
       slug(prev_v["ref"]), e(prev_v["ref"]), e(prev_v["refKo"]),
       slug(next_v["ref"]), e(next_v["ref"]), e(next_v["refKo"]),
       FOOTER, e(ref_ko), e(ref), SW_REGISTER)

    return head(title, description, url, extra) + "\n\n" + body, extra


def short(text, limit):
    text = re.sub(r"\s+", " ", str(text)).strip()
    return text if len(text) <= limit else text[:limit - 1].rstrip() + "…"


# ------------------------------------------------------------------ library

def library_page(verses, wallpapers):
    url = SITE + "/verse/"
    cards = []
    for v in verses:
        s = slug(v["ref"])
        moods = " ".join(v.get("moods") or [])
        search = " ".join([v["ref"], v["refKo"], " ".join(v.get("moods") or [])]).lower()
        cards.append(
            '                <a class="vx-card" href="/verse/%s" data-moods="%s" data-search="%s">'
            '<span class="vx-ref"><span class="i18n-en">%s</span><span class="i18n-ko">%s</span></span>'
            '<span class="vx-text"><span class="i18n-en">%s</span><span class="i18n-ko">%s</span></span></a>'
            % (s, e(moods), e(search), e(v["ref"]), e(v["refKo"]), e(v["text"]), e(v["textKo"])))

    description = ("Every verse shared on British Daily Bible, one page at a time — "
                   "%d verses in Korean and English with a short reflection, a prayer and a wallpaper." % len(verses))
    extra = """    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Verse Library",
      "url": "%s",
      "description": %s,
      "inLanguage": ["en-GB", "ko"],
      "isPartOf": { "@type": "WebSite", "name": "British Daily Bible", "url": "%s" }
    }
    </script>""" % (url, json.dumps(description), SITE)

    body = """<body>
%s

    <main id="main-content" role="main">
        <div class="container">
            <section class="page-hero" aria-labelledby="vx-title">
                <h1 id="vx-title" data-i18n="vsLibraryTitle">Verse Library</h1>
                <p data-i18n="vsLibrarySub">Every verse we have shared, one page at a time. Open one to read it, pray it, and pass it on.</p>
            </section>

            <div class="vx-tools">
                <div class="chip-row" role="group" aria-label="Filter by how you feel" data-i18n-aria-label="aVerseFilter" style="margin:0">
                    <button class="chip is-active" type="button" data-filter="all" data-i18n="vsFilterAll">All</button>
                    <button class="chip" type="button" data-filter="anxious" data-i18n="vsFilterAnxious">Anxious</button>
                    <button class="chip" type="button" data-filter="grateful" data-i18n="vsFilterGrateful">Grateful</button>
                    <button class="chip" type="button" data-filter="joyful" data-i18n="vsFilterJoyful">Joyful</button>
                </div>
                <input id="vx-search" class="vx-search" type="search" placeholder="Search a verse (e.g. Psalm 130)" data-i18n-placeholder="vsSearch" aria-label="Search verses" data-i18n-aria-label="aVerseSearch">
            </div>

            <p class="vx-count" id="vx-count"></p>

            <div class="vx-grid" id="vx-grid">
%s
            </div>
            <p class="vx-empty" id="vx-empty" data-i18n="vsEmpty" hidden>No verse matches that search yet.</p>

            <div class="wp-next">
                <a class="btn-outline" href="/wallpapers" data-i18n="navWallpapers">Wallpapers</a>
                <a class="btn-outline" href="/bible-quiz" data-i18n="homeQuizCardTitle">Bible Quiz</a>
            </div>
        </div>
    </main>

%s

    <script>
    (function () {
        var cards = Array.prototype.slice.call(document.querySelectorAll('.vx-card'));
        var search = document.getElementById('vx-search');
        var count = document.getElementById('vx-count');
        var empty = document.getElementById('vx-empty');
        var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
        var mood = 'all';

        function lang() {
            try { return localStorage.getItem('userLang') === 'ko' ? 'ko' : 'en'; } catch (e) { return 'en'; }
        }
        function t(key, fallback) {
            var dict = window.BDB_I18N && window.BDB_I18N[lang()];
            return (dict && dict[key]) || fallback || key;
        }

        function apply() {
            var q = (search && search.value || '').trim().toLowerCase();
            var shown = 0;
            cards.forEach(function (card) {
                var moods = (card.getAttribute('data-moods') || '').split(' ');
                var hay = card.getAttribute('data-search') || '';
                var okMood = mood === 'all' || moods.indexOf(mood) !== -1;
                var okText = !q || hay.indexOf(q) !== -1;
                var show = okMood && okText;
                card.style.display = show ? '' : 'none';
                if (show) shown++;
            });
            if (empty) empty.hidden = shown !== 0;
            if (count) {
                var template = t('vsCount', '{n} verses');
                count.textContent = template.replace('{n}', shown);
            }
        }

        chips.forEach(function (chip) {
            chip.addEventListener('click', function () {
                mood = chip.getAttribute('data-filter');
                chips.forEach(function (c) { c.classList.toggle('is-active', c === chip); });
                apply();
            });
        });
        if (search) search.addEventListener('input', apply);
        document.addEventListener('bdb:langchange', apply);
        apply();
    })();
    </script>

%s
</body>
</html>
""" % (nav("navVerses"), "\n".join(cards), FOOTER, SW_REGISTER)

    return head("Verse Library — Every Verse in Korean & English | British Daily Bible",
                description, url, extra) + "\n\n" + body


# ------------------------------------------------------------------ sitemap

def update_sitemap(verses):
    path = os.path.join(ROOT, "sitemap.xml")
    src = open(path, encoding="utf-8").read()
    rows = ["  <!-- verses:start — generated by scripts/build_verses.py -->"]
    for v in verses:
        rows.append("  <url>\n    <loc>%s/verse/%s</loc>\n    <lastmod>%s</lastmod>\n"
                    "    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>"
                    % (SITE, slug(v["ref"]), TODAY))
    rows.append("  <!-- verses:end -->")
    block = "\n".join(rows)

    if "<!-- verses:start" in src:
        src = re.sub(r"  <!-- verses:start.*?<!-- verses:end -->", block, src, flags=re.S)
    else:
        src = src.replace("</urlset>", block + "\n</urlset>")
    open(path, "w", encoding="utf-8").write(src)


def main():
    verses = load_array(os.path.join(ROOT, "verses.js"), "DAILY_VERSES")
    wallpapers = load_array(os.path.join(ROOT, "wallpapers-data.js"), "WALLPAPERS")
    os.makedirs(OUT, exist_ok=True)

    for i, v in enumerate(verses):
        page, _ = verse_page(v, i, verses, wallpapers)
        open(os.path.join(OUT, slug(v["ref"]) + ".html"), "w", encoding="utf-8").write(page)

    open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(library_page(verses, wallpapers))
    update_sitemap(verses)
    print("built %d verse pages + verse/index.html + sitemap block" % len(verses))


if __name__ == "__main__":
    main()
