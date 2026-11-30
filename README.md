# ialleejy / Jong-Yun Lee

Personal portfolio for web and cloud security research, CTF infrastructure, and selected engineering projects

- [English](https://jongcoding.github.io/)
- [한국어](https://jongcoding.github.io/index_ko.html)

## Local preview

Static HTML and CSS with no build dependencies
Project diagrams, the MSG CTF entrance sequence and the photograph viewer use optional scripts. Photographs and the completed game board also have direct links
Professional experience and community activities have separate sections and navigation links
ENKI WhiteHat appears under Experience. Its competition record pairs dates with the owner's contribution. Inter-university CTF operations covers MSG CTF and INC0GNITO. APEX RT&GT and MJSEC appear under Activities. Teaching has its own section and navigation link
Military service has its own section after Background and is not listed as professional experience

```sh
python scripts/preview.py
```

Open `http://127.0.0.1:8000/` or `http://127.0.0.1:8000/index_ko.html`

## Editing

| File | Purpose |
| --- | --- |
| `index.html` | English content |
| `index_ko.html` | Korean content |
| `assets/portfolio.css` | Shared layout, responsive rules, and print styles |
| `assets/portfolio-studio.css` | Personal profile, project poster, media viewer and event records in both languages |
| `assets/portfolio-gallery.js` | Optional media dialog, mobile menu and language navigation |
| `assets/msg-opening.js`, `assets/msg-opening.css` | The event's maple logo and board entrance, played once when visible with replay and reduced-motion support |
| `assets/portfolio-motion.css` | Project-specific vector sequences |
| `assets/portfolio-platform.css` | MSGCTF supply chain, inventory, container placement and monitoring scenes |
| `assets/portfolio-motion.js` | Visibility, pause, replay and motion preferences |
| `assets/fonts/` | Local SUIT and Manrope fonts, SIL OFL licenses and source notes |
| `assets/brands/` | Official project, company and provider artwork, with source notes |
| `assets/competitions/` | Event and organizer artwork, with links to the original sources |
| `docs/content-notes.md` | Content sources and editorial decisions |

Update both language pages together and preserve the same links in each
The presentation stylesheets and script use version query strings so returning visitors receive the updated assets
When changing those files, update their `?v=` values in both HTML heads together

- Keep the personal contribution clear and link to supporting work
- Keep the featured repositories and development journal visible. Group supporting references and the six additional projects in native disclosures
- Use native disclosures for supplementary role descriptions, screenshots and materials
- Do not add sentence-ending periods or decorative dots to visible copy
- Preserve the distinction between DEF CON finals participation and the qualifier ranking
- Retain the owner's confirmed graduation status
- Avoid unverified completion claims, rankings or production capacity figures

The **MSG CTF 2026** case study links the PM’s [cloud development journal](https://ialleejy.tistory.com/72) to the platform behind the 8 November event for 75 teams and 150 participants. It covers multi-cloud credits, K3s provisioning and the Azure Windows VM pool
The two 2025 MSG CTF events have their own record under Inter-university CTF operations, including the original platform repositories and screenshots

## Project previews

The opening profile pairs the original portrait with the owner's research interests in web zero-days and cloud security. ENKI WhiteHat appears first under Experience. The GnawLab project includes the owner’s DEF CON 34 stage photograph, the conference programme and a supplementary AWS diagram. Awards and competitions precede a closed disclosure containing six more projects

MSGCTF introduces all seven platform roles across four scenes, led by DevSecOps, Resource Broker, Instance Scheduler and Monitoring
DevSecOps assembles and scans container images during challenge registration, publishing images to GHCR and SBOM/release files as Actions artifacts for Backend ingestion
Resource Broker queries shared AWS, Azure and Google Cloud inventory and holds selected capacity
Instance Scheduler dispatches Runtime creation to the reserved target and commits the reservation after successful workload creation
Isometric containers descend into separate team namespaces, while a separately labelled planned Monitoring flow illustrates a future Scheduler recovery handoff
The architecture disclosure distinguishes the original design illustration from the event’s documented deployment
GnawLab shows a document passing into a knowledge base, the Bedrock Agent flow and the boundary between context and authority
WEAVE moves from its five root-cause categories to a case study and differing component interpretations
DBREACH illustrates a Docker/MariaDB setup, data blocks compressing and the review of experiment conditions
These are conceptual overviews, with the original research screenshots available in each project's materials
All previews include chapter progress, with a 24-second timeline for MSGCTF and 12 seconds for the other three
Scene layers have exclusive visibility, with each completed result held before the next scene begins
Completion marks follow their corresponding actions, and all animated objects share one playback clock

MSGCTF, GnawLab, WEAVE, INC0GNITO, MJSEC and ENKI WhiteHat use their source artwork alongside the relevant project or role
The MSG CTF cover uses the full event logo. An HTML and CSS adaptation plays the event's maple-leaf opening and clockwise board reveal once when 40% of the preview is visible. Offscreen playback pauses. The control can replay the entrance or skip to the completed board. Reduced-motion visitors automatically see the static board. The board image also has a direct link when JavaScript is disabled. [Official media record](https://github.com/MSG-CTF/msg-ctf.github.io/blob/main/docs/asset-sources.md)
The 2025 operations record uses its historical artwork
The conference talk, competition floor, scoreboards and APEX group photographs open in the keyboard-accessible viewer. The architecture disclosure pairs a four-stage design illustration with a link to the deployed architecture
Two attributed review links preserve their local-test boundaries, while live deployment and recovery validation remain explicitly separate
Broker and Runtime links point to their implementation branches rather than the README-only defaults
The seven component repository links remain visible below the project
On narrow screens the case introduction, images and operating notes stack in reading order
Image layers, inventory racks, reservation receipts and ribbed containers distinguish each service's input and output
Shared body and link text use larger sizes and stronger contrast
Repository groups use one restrained GitHub mark followed by their repository names, while individual primary code links retain an icon and visible label
Document, challenge, provider-adapter and download links use descriptive text without repeated GitHub marks
Other service links use the original LinkedIn, Tistory, Notion, Dreamhack, CTFtime, Discord and Docker artwork, plus a simple email icon
Public event archives, Notion records and Tistory write-ups share one service mark per group
The contact links form a two-column layout on phones, with consistent icon alignment and keyboard focus
Links have accessible names and visible keyboard focus styles
The illustrations summarize the design and do not claim to be production recordings or measured telemetry
Four scene buttons let visitors choose a stage and pause there to read at their own pace
An optional native disclosure lists all seven roles and their connections, while all seven repository links remain visible outside it
GnawLab combines its wordmark with AWS service icons and document movement
WEAVE uses a folder index, an expanding case sheet and a comparison of component interpretations
Logo colors and aspect ratios are preserved and all assets are hosted locally
See [brand asset sources](assets/brands/README.md) for provenance

- Each sequence runs once when at least 35% of the preview is visible
- The initial animation frame is prepared before autoplay so completed objects cannot flash before their actions
- Brand images are decoded before playback begins
- Playback pauses outside the viewport or while the document is hidden
- A manual pause persists until the viewer resumes it, and a finished sequence can be replayed
- Reduced-motion preferences keep all previews static and remove playback controls, while MSGCTF scene selection remains available without animation
- Data-saving mode disables autoplay while keeping manual playback available
- JavaScript-disabled browsers retain the previews' first frames, the expandable MSGCTF role overview, text and all project links

Keep motion limited to the project previews and avoid ambient loops, decorative dots and entrance animations on text

The event record credits Web challenge authorship in both CODEGATE stages and the CCE qualifier, and Live Fire in the CCE finals. ACDC and Gyeongnam Technopark distinguish authoring dates from competition dates. HACKTHEON lists the finals and the next morning’s walkthrough separately

MSGCTF's build scene shows source validation, layer assembly, image scanning, SBOM preparation and publication in that order
The Scheduler receipt stays HELD until Runtime creation succeeds, then changes to COMMITTED before the final result
Monitoring draws only the observed trace before revealing the warning and recovery request
GnawLab separates context delivery from the subsequent action call, WEAVE reveals interpretations after their input, and DBREACH waits for compressed data before showing its size bracket

## Hosting

GitHub Pages serves the repository root from `main`
Merging changes into `main` updates the public site
Feature branches are for review and do not change the live site

## Fonts

[SUIT Variable](https://github.com/sun-typeface/SUIT) handles Korean and body copy, while [Manrope](https://github.com/googlefonts/manrope) handles the nickname, Latin headings and selected illustration labels
Both are distributed under the SIL Open Font License 1.1, which permits use in commercial websites and bundling with the site while retaining the copyright and license notices
Their unchanged WOFF2 files are served locally and preloaded, with no runtime request to Google Fonts or another external font service

Type uses regular body text, medium links, semibold titles and bold section labels, with shared spacing and restrained tracking across both languages
Project previews share the same font stacks, lighter borders, six-pixel corners and consistent inner alignment

Retain `assets/fonts/SUIT-LICENSE.txt` and `assets/fonts/Manrope-LICENSE.txt` when distributing these fonts
See [font sources](assets/fonts/README.md) for exact source files and provenance
The former Pretendard file and its license remain in the repository for historical assets and are not requested by either page
