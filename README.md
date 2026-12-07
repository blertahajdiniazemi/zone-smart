# Zone Smart & Automation — signal build (Albanian)

A complete website for **ZONE GROUP SMART & AUTOMATION**: smart homes,
smart buildings, BMS, automation, IoT and systems integration.

Plain HTML, CSS and JavaScript. No build tools, no dependencies, no
monthly fees — same architecture as its sibling, Zone Real Estate.

Double-click `index.html` to see it. Everything works offline except
the web fonts, which need an internet connection.

---

## The design decisions

**The rule: nothing moves until it is triggered.** This is the one
thing that separates this site from its sibling. Zone Real Estate is
liquid — it drifts constantly and overshoots when it lands. A building
automation system is the opposite: it sits still, waits for a trigger,
propagates along a path, and settles exactly. So here the background
grid does not move at all, the easing curves have no bounce in them,
and every single animation is a response to something — a scroll, a
pointer, a tap. If you add anything later, make it obey that.

**Palette: violet and cyan on near-black, used sparingly.** The five
brand colours are the only colours in the stylesheet; everything else
is derived from them with opacity. Violet is reserved for primary
actions and emphasis, cyan for connectivity and system state. The two
only run together as a gradient in four places — the hero's second
line, the hub title, hairlines on elevated panels, and the wires in
the integration diagram. That restraint is deliberate: it keeps the
site reading as premium building automation rather than gaming or
crypto.

**Signature: the status rail.** Down the right edge on desktop. One
node per section, and a charge that runs the bus down to whichever
node is live. It is the sibling of Zone Real Estate's liquid gauge,
translated from plumbing into wiring.

**The hero is the product, not a photograph.** Most competitors open
with a stock photo of a modern house. This opens with a working
control panel that has already selected the scenario matching the
visitor's actual time of day — arrive at 11pm and it is showing you
"Natën". Tap a scenario and the room further down the page changes
with it. It is the fastest possible way to explain what the company
sells.

---

## The motion system, piece by piece

| Effect | Where | How |
|---|---|---|
| Plan grid | Behind everything | A fine 48px grid plus a 240px structural grid, completely static. The page is drawn on a technical drawing. |
| Presence | Desktop only | The grid brightens around the cursor — a presence sensor bringing a zone up. |
| Reveal | All content | Rises 22px and locks. No blur, no bounce. Fires once. |
| Status rail | Right edge, desktop | Active node lights, charge runs the bus down to it. |
| Trace | Between sections | A hairline with a node on it. A charge crosses it occasionally. Replaces the sibling site's water waves. |
| Diagram | Integration section | Wires energise in sequence the first time it is seen, sources first, then hub, then interfaces. Then it rests. |
| Hub ring | Integration section | The only continuous animation on the page, and almost invisible. It is the running system. |
| Scenario change | Panel and room | Every property transitions on the same curve, so it reads as one coordinated action rather than eight separate ones. |
| Sensor ping | Room | Fires once per scenario change. The sensor registers the event. |
| Card wake | Service cards | A gradient hairline runs along the top edge on hover — the card comes online. |

All of it stops under **prefers-reduced-motion**, with content left
visible and in place — nothing gets stuck invisible.

---

## The files

| File | What it is | Do you edit it? |
|---|---|---|
| `content.js` | Phone number, email, and every word on the site | **Yes — this is your file** |
| `images/` | Illustrations | **Yes — put pictures here** |
| `index.html` | Page structure | No |
| `style.css` | All visual design and theme tokens | Only to change the look |
| `script.js` | Builds every section from your content | No |
| `systems.js` | The motion engine | No |

---

## Step 1 — Change the contact details

Everything is at the top of `content.js`:

```js
const DISPLAY_PHONE = "+383 49 588 211";
const CALL_PHONE    = "+38349588211";
const WHATSAPP      = "38349588211";
const EMAIL         = "info@zonegroup-ks.com";
```

**DISPLAY_PHONE** is what visitors see — reformat it however you like.
**CALL_PHONE** is what actually gets dialled: country code, then digits
only, no spaces. **WHATSAPP** is the same digits without the `+`.

> **These are currently the Zone Real Estate number and a guessed email
> address.** Replace both before the site goes live, or quote requests
> will land in the wrong place.

## Step 2 — The Albanian text

All of it is in `content.js`, in labelled blocks: `HERO`, `SERVICES`,
`INTEGRATION`, `SMART_HOME`, `BUILDING`, `ENERGY`, `WHY`, `PROCESS`,
`QUOTE`, and a `TEXT` block for interface labels, buttons, form fields
and validation messages.

Change a word there and it changes everywhere on the page. Nothing
customer-facing is hardcoded in `index.html`.

**One rule that will break the navigation if you ignore it:** each
entry in `NAV` has an `id` that must match a section `id` in
`index.html`. If you rename one, rename both, or that nav link and its
rail node will stop working.

## Step 3 — Edit the services

Each service card is one block in the `SERVICES` list:

```js
{
  code: "SH-01", icon: "home", title: "Smart Home",
  text: "Ndriçimi, klima, perdet, siguria dhe pajisjet...",
  tags: ["Ndriçim", "Klimë", "Perde", "Skenarë", "Siguri"]
},
```

- **To add one:** copy a block from `{` to `}` including the comma,
  paste, change the values.
- **To remove one:** delete the whole block and its comma.

`code` is the small monospace label in the corner — it is written in
the vernacular of BMS point naming, so keep the same shape
(`XXX-00`) if you add more.

`icon` must be one of: `home`, `building`, `bms`, `iot`, `auto`,
`energy`, `light`, `hvac`, `integrate`, `blind`, `shield`, `sensor`,
`phone`, `tablet`, `panel`, `thermo`. Anything else falls back to the
IoT icon rather than breaking.

Nine cards fill three clean rows of three. Ten will leave one alone on
the last row.

## Step 4 — Edit the scenarios

The `SCENARIOS` list drives two things at once: the control panel in
the hero and the room in the Smart Home section. Change it in one
place, both update.

```js
{
  key: "mengjes",
  name: "Mirëmëngjes",
  time: "07:00",
  note: "Perdet hapen ngadalë, klima ngrohet...",
  steps: ["Hapen perdet", "Klima shkon në 21.5°", "Ndriçim i butë 40%"],
  light: 40, blind: 100, temp: 21.5, warmth: 55, secure: false
}
```

| Value | Range | What it does |
|---|---|---|
| `light` | 0–100 | Brightness. Drives the panel bar and the pool of light on the floor. |
| `blind` | 0–100 | How open the blinds are. 100 is fully open. |
| `temp` | number | Temperature in °C. Shown on the panel and the thermostat. |
| `warmth` | 0–100 | Light colour, cool to warm. |
| `secure` | true/false | Arms the security indicator. |
| `time` | "HH:MM" | Sets how much daylight comes through the window. |

The `key` values `mengjes`, `dalje`, `mbremje` and `nate` are used to
pick which scenario is showing when the page loads, based on the
visitor's real clock. If you rename a key, the page falls back to the
first scenario in the list — harmless, but you lose that touch.

## Step 5 — Where the quote form goes

The site has no server, so the form does not email anything by itself.
It validates the fields, assembles a readable Albanian message, and
hands it to **WhatsApp** or to the visitor's **mail client**. The
visitor presses send. You receive it either way, and nothing about
anyone is stored on the site.

If you would rather have submissions land straight in an inbox, the
usual free option is Formspree: create a form there, then in
`script.js` replace the body of `send()` with a `fetch()` POST to your
Formspree endpoint. Ask and I can wire that in.

## Step 6 — Replace the illustrations

`images/smart-building.svg` is a drawn technical cross-section, so the
site looks finished straight away. To use photographs instead:

1. Put the files in the `images` folder.
2. Name them simply, with no spaces and **no Albanian special
   characters** — `ndërtesë prishtinë.jpg` will cause trouble;
   `ndertese-prishtine.jpg` will not. Web servers handle ë and ç in
   filenames badly.
3. Update the `src` in `index.html` where `smart-building.svg` appears.

Resize photos to about 1200px wide first. Straight-from-the-phone
photos are often 5MB each and will make the site slow.

Choose pictures where the technology is **integrated into real
architecture** — a panel on a real wall, a real plant room, an
engineer at a real installation. Avoid robots, holograms, circuit
boards and neon; they undermine exactly the credibility this site is
built to establish.

---

## Step 7 — Put it online with GitHub Pages (free)

1. Create a new **public** repository on GitHub, e.g. `zone-smart-automation`.
2. Upload all these files, keeping `images` as a folder.
3. Go to **Settings → Pages**.
4. Set **Source** to `Deploy from a branch`, branch `main`, folder
   `/ (root)`. Save.
5. Live in a minute or two at
   `https://yourusername.github.io/zone-smart-automation/`

## Step 8 — Your own domain

A `CNAME` file is already included, pointing at
`smart.zonegroup-ks.com` to sit alongside
`realestate.zonegroup-ks.com`. Change it if you want a different
subdomain.

1. Point the subdomain at GitHub. Their guide lists the exact records:
   https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site
2. In **Settings → Pages**, enter your domain and tick **Enforce
   HTTPS** once it appears (usually within an hour).

---

## Security and privacy

- GitHub Pages serves over HTTPS automatically.
- No database, no login, no server code, so the usual ways sites get
  broken into do not apply.
- The form stores nothing. It opens WhatsApp or a mail client with the
  message prefilled, and the visitor sends it themselves.
- Unlike the Real Estate repository, there is **no admin panel and no
  Supabase keys here**. If you later add one, never put a service_role
  key or a GitHub token in a file the browser downloads.

---

## Tuning the design

Everything is in `style.css`, at the top in `:root`. The five brand
colours are declared once and everything else derives from them:

```css
--background: #100D18;
--surface:    #19142A;
--primary:    #876CFF;
--secondary:  #48D4E8;
--text:       #F4F1FF;
```

Change `--primary` and every button, active state, accent hairline and
diagram wire follows. There are no loose hex values further down the
file — please keep it that way.

**To calm the background:** lower the `opacity` on `.field__mass--violet`
from `0.20`, or raise `.field__grid` opacity from `0.035` to make the
plan grid more architectural and present.

**To turn off the presence highlight:** delete the
`<span class="field__presence" id="presence">` line from `index.html`.

**To change how fast things settle:** `--settle` and `--signal` at the
top of `:root`. Neither has overshoot in it, and adding some would
break the rule the whole page follows — if you want a bouncier feel,
you want the Real Estate site's `--settle` instead.

**To hide the status rail:** it already disappears below 1180px. To
remove it entirely, delete the `<nav class="rail">` block from
`index.html`.

---

## One thing worth knowing

The integration diagram's wires are **measured, not hardcoded**. The
nodes are ordinary HTML laid out by CSS grid, and `script.js` reads
their real positions and draws curves between them. That is why the
wiring is still correct when the layout reflows from six columns to
two on a phone. If you add or remove a node in `INTEGRATION.sources`
or `.outputs`, the diagram rewires itself — you do not need to touch
any coordinates.

## Languages (SQ / EN) and Zone Group navigation

Albanian stays the default; English is built in and needs no setup, service or build step.

- **Switching:** the SQ / EN switch sits in the Zone Group bar at the top of the page and in the group band at the bottom. The English page can also be opened directly: `https://smart.zonegroup-ks.com/?lang=en`.
- **Remembered everywhere:** the choice is kept in the address (`?lang=en`), in a cookie shared by every `*.zonegroup-ks.com` site, and in localStorage. Every link to another Zone Group website carries the language, so visitors continue in the same language from site to site.
- **Zone Group bar:** the bar above the site header links back to the main website and opens a panel with all 14 companies by field; this company is marked "You are here".
- **`i18n/en.js`** is this site's English dictionary (exact Albanian text → English). When you change or add Albanian text in the HTML or content files, update the same sentence there; any text not listed stays in Albanian on the English page.
- **`images/en/`** holds the English copies of the illustrations that contain text; the English page swaps them in automatically.
- **Form messages** (the email or WhatsApp text the form prepares) are written in the visitor's language.
- **`zg/`** holds the shared Zone Group files (`zg-i18n.js` language engine, `zg-nav.js` group bar and company panel, `zg.css`). They are identical in all 15 repositories; if you ever change them, copy the same files to every repository.

## License

Copyright © 2026 Zone Group. All rights reserved.

This is not open-source software. The code, text, images and design in
this repository and on the website built from it may not be copied,
modified, redistributed or reused, in whole or in part, without written
permission from Zone Group. See [`LICENSE`](LICENSE) for the full terms.

To request permission, write to info@zonegroup-ks.com.
