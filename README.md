# The Connection

**A visual atlas of human knowledge.** Explore how people, places, inventions, discoveries, events and ideas connect across time and disciplines.

## Current collection

- **2,854 subjects** across **565 collections**
- **1,775 relationships** connecting subjects across disciplines
- **132 historical milestones**
- **81 biographical profiles**
- **2,608 source-register records** (including alternate reading formats, not all independent sources)

The catalogue is not a quality score. The latest automated audit records 163 research-enriched subjects, 958 review-pending subjects and 1,733 starter subjects. All 310 claim records still await independent editorial review. The audit also identifies 500 starter outlines that need substantive research. See the [Phase 2 editorial roadmap](PHASE_2_ROADMAP.md) for the next research batch and quality standards.

The atlas includes global history, science, culture and technology alongside a deeper collection on Bengal and Bangladesh.

## Experience

- Editorial, magazine-inspired interface with a warm paper palette and restrained typography
- Subject reading panels with photographs, overviews, historical milestones, people, connected subjects and references
- A world-history timeline from early human societies to the present, with period filters and a dedicated Bengal and Bangladesh strand
- Biographical profiles for selected figures connected to the timeline
- A visual collection browser with 500 subject collections
- Search across titles, descriptions, categories and subject types
- Connection Finder that traces a route between two subjects
- Curated reading journeys that connect subjects into guided stories
- Wikipedia article extracts surfaced in subject panels when available
- A structured source register linking subjects to general references, historical references and biographical references
- Publisher, source-type and source-role labels shown in subject readers, with a clear note distinguishing linked references from independently verified claims
- Personal saved collection stored in browser LocalStorage
- Responsive layout for desktop and mobile

## Sources and editorial approach

The historical chronology and biographies in `data/history.json` are editorial paraphrases based on linked references. World-history entries draw on OpenStax World History, the Council on Foreign Relations, UNESCO, the United Nations, NASA, national archives and other institutional publications. Bengal and Bangladesh entries draw on Banglapedia, UNESCO, the University of Dhaka and institutional historical publications. Wikipedia is used as a discovery and further-reading source where appropriate, not as the sole authority for the curated chronology.

Approximate dates are marked with `c.` or a period range. Some dates and periodisations differ across historians; where the evidence does not support a precise date, the interface preserves an approximate range rather than implying false certainty. Every historical event and biographical profile links to its reference.

Where available, the website retrieves a page thumbnail and short extract from Wikipedia's REST page-summary endpoint at runtime. Images and summaries remain subject to the source article's availability and licensing; consult the linked article and its image-credit information before reusing material elsewhere.

This is a growing, selective collection, not a claim to represent every relationship or a complete account of any subject. The summaries are introductions, not substitutes for specialist research.

## Source register and verification

`data/sources.json` is the central source-link registry. Each record has a stable ID, title, publisher, URL, role and the subject IDs it supports. Repeated URLs are consolidated into one record with merged subject IDs and source roles. The registry contains 1435 unique URL records. Source classes describe the type of source, not a quality score. Some references support timeline or biographical entries rather than a subject page, so their topic ID list is intentionally empty. Source classes describe the type of source, not a quality score. 

The registry is a provenance layer, not an automatic credibility score. A link being present does not mean every claim has been independently audited. Wikipedia is labelled as a general reference and discovery starting point. Subject-specific research should progressively add primary documents, peer-reviewed work and specialist institutional publications, especially for technical, disputed or sensitive claims. Historical and biographical links are retained as references to the corresponding archive entries.

## Research-enriched subjects

Eight focused research batches have enriched foundational subjects and selected entries across global history, public health, climate, engineering, philosophy, literature, culture, politics, economics and South Asian history. Batch 004 added 25 subjects and 50 claims; Batch 005 adds a further 25 existing subjects, 50 claim-level records and 21 new subject-specific references. All remain marked `research-enriched` and `editorial-review-pending` until a separate independent editorial review is documented.

## Knowledge quality standard

Every subject now carries an explicit editorial status. `starter` identifies a template-based introductory entry that needs substantive research. `review-pending` means the entry has not passed a documented editorial review. Neither status implies verification. Source links are tracked separately from claim-level verification.

The next content workflow is to research a subject, write an original concise explanation, attach at least two independent high-quality references where practical, record dates and uncertainty, and review its cross-disciplinary relationships. Primary sources are preferred for historical claims; peer-reviewed literature and specialist institutions are preferred for scientific and technical claims. Sources must support the specific subject, not merely its broad discipline.

The reusable editorial rules and required subject fields are documented in `data/editorial-standard.json`.

## Selected research references

- [Banglapedia: Pala Rule](https://en.banglapedia.org/index.php?title=Pala_Rule)
- [Banglapedia: Somapura Mahavihara](https://en.banglapedia.org/index.php/Somapura_Mahavihara)
- [UNESCO: Somapura Mahavihara at Paharpur](https://whc.unesco.org/en/list/322)
- [Banglapedia: Battle of Palashi](https://en.banglapedia.org/index.php?title=Palashi%2C_The_Battle_of)
- [Banglapedia: The Permanent Settlement](https://en.banglapedia.org/index.php?title=Permanent_Settlement%2C_The)
- [Banglapedia: Partition of Bengal, 1905](https://en.banglapedia.org/index.php?title=Partition_of_Bengal%2C_1905)
- [Banglapedia: Annulment of Bengal Partition](https://en.banglapedia.org/index.php?title=Annulment_of_Bengal_Partition)
- [Banglapedia: Language Movement](https://en.banglapedia.org/index.php/Language_Movement)
- [Banglapedia: Sheikh Mujibur Rahman](https://en.banglapedia.org/index.php?title=Rahman%2C_Bangabandhu_Sheikh_Mujibur)
- [University of Dhaka: Historical Outline](https://www.du.ac.bd/index.php/university/HistoricalOutline)
- [Banglapedia: Bengal Famine, 1943](https://en.banglapedia.org/index.php?title=Famine%2C_1943)

## Run locally

Run the project through a local static server, such as VS Code Live Server. The site loads JSON files with `fetch`, so opening `index.html` directly as a file may prevent the data from loading.

## GitHub Pages

The repository is designed for GitHub Pages with the `main` branch and `/(root)` folder.

https://sarker908.github.io/the-connection/

## Technology

HTML, CSS, vanilla JavaScript, JSON, Wikipedia REST page summaries and browser LocalStorage. No backend or paid API is required.


## Research Batch 004: Philosophy, Literature, Politics, Economics and Scientific Ideas

**Completed:** 28 November 2026  
**Subjects enriched:** 25 existing subjects  
**New claim-level records:** 50  **New specialist source records:** 19

This batch deepens 25 subjects with existing cross-disciplinary relationships. It covers globalization and economics; writing, music and literature; democracy, human rights and the rule of law; the Bengal Renaissance, Buddhism and the Reformation; and scientific figures and concepts including Darwin, Leonardo da Vinci, Marie Curie and radioactivity. Each entry has been rewritten in original language and linked to two distinct references through claim-level provenance. Existing subject IDs, collections and connections were preserved.

**Editorial status:** research-enriched, not expert-reviewed. Claim references support traceability and further reading; they do not certify every sentence as independently verified. Historical interpretation, specialist context and source quality still require a separate editorial review.

**Structural audit:** 2280 subjects, 1663 relationships, 1386 source records and 236 claim records. All relationship endpoints, claim subject IDs and claim source IDs resolve. Every Batch 004 and Batch 005 subject has at least one existing relationship and two distinct references.


## Research Batch 005: Global History, Bengal and Cultural Exchange

**Completed:** 28 November 2026  
**Subjects enriched:** 25 existing subjects  
**New claim-level records:** 50  
**New specialist source records:** 21

This batch strengthens 25 existing subjects spanning World War II, Ancient Greece, the Black Death, the Indus and Mughal civilisations, Bengal's political history, the 1971 Liberation War, the Bengal famine, Bengali writers and reformers, the South Asian monsoon, the Bengal Delta, Dhaka, Somapura Mahavihara, silk networks, jazz and Bengal muslin. Two claim-level statements per subject are linked to distinct references. Existing subject IDs, collections and relationships were preserved.

**Editorial status:** research-enriched, not expert-reviewed. Historical interpretation, contested casualty estimates, colonial policy and political narratives require independent review. References provide traceability and further reading; they do not certify every sentence.


## Research batch 006: global civilisations and knowledge traditions

Batch 006 adds 26 atlas subjects across African kingdoms and cities, Chinese and Japanese history, Persian and Arab empires, Indigenous American civilisations, and the history of mathematics and literature. It contributes 52 claim records, 32 source records, and 30 connections. The new records are stored additively in `data/research-batches/batch-006.json`; the application merges this batch at load time without rewriting the large core subject, connection, source or claim files. All claims remain marked `editorial-review-pending` until separate independent editorial review. The source registry provides traceability and further reading, not a guarantee that each claim has been independently verified.


## Stage 007: richer subject reading

The subject reader now includes an in-panel search for direct relationships. Visitors can filter a subject's recorded connections by title, collection or relationship description without leaving the article. The visible connection count updates as the list is filtered. This is a browsing improvement only; it does not create or infer new relationships.


## Stage 008: searchable historical timeline

The history archive now supports keyword search across event titles, summaries, dates, regions and source labels, alongside the existing period and region filters. Filters work together and update the result count and timeline in place.


## Stage 009: clearer research provenance

Subject readers now state the number and recorded review status of linked research claims. External source links are restricted to explicit HTTP(S) URLs before rendering. Editorial-review-pending remains visible as a status rather than being presented as verification.


## Stage 010: continue exploring

The personal collection panel now includes a locally stored list of up to 12 recently viewed subjects, in addition to saved subjects. Reading history stays in the visitor's browser and is not sent to a server. Visitors can reopen a recent subject directly from the panel.


## Stage 011: guided journey clarity

Reading journey headers now show the number of stops in each path, making the scope of a journey clear before visitors begin. Keyboard focus is more visible on journey actions and step rows. Existing completion tracking and local progress are preserved.


## Stage 012: structural data audit

On startup, the application now checks subject-ID uniqueness, connection endpoints and claim references to subjects and source records after merging the research batch. The compact report is available in the browser console as `window.__THE_CONNECTION_AUDIT__`. The audit checks structural integrity only; it does not fact-check historical or scientific claims.


## Research batch 007: Southeast Asian networks and Pacific worlds

**Completed:** 28 November 2026  
**New subjects:** 18  
**New connections:** 36  
**New specialist source records:** 17  
**New claim-level records:** 36

This additive batch expands coverage of Southeast Asian political and maritime history and Pacific settlement and navigation. It adds Srivijaya, Majapahit, the Khmer Empire, Angkorian water management, Champa, Funan, Bagan, Ayutthaya, the Malacca Sultanate, Borobudur, Sukhothai, the Pyu Ancient Cities, Polynesian wayfinding, Lapita, Rapa Nui, Taputapuātea, maritime Southeast Asian trade networks and Māori settlement of Aotearoa. Each new subject is linked through two meaningful relationships and two claim-level research records. The references draw on UNESCO World Heritage documentation, the Metropolitan Museum of Art, the Smithsonian National Museum of Asian Art and Te Ara: The Encyclopedia of New Zealand.

**Editorial status:** research-enriched, not expert-reviewed. Chronologies, political boundaries, migration routes and interpretations of archaeological evidence remain subject to specialist review. In particular, the historical labels Funan and Lapita do not represent simple, uniform states or peoples. Sources provide traceability and further reading, not certification of every statement.


## Research batch 007: cross-disciplinary foundations

Batch 007 adds 30 meaningful relationships and 22 claim-level source records across 11 existing foundational subjects: the Internet, the Web, Internet protocols, AI, semiconductors, climate, agriculture, evolution, DNA, writing and paper. It strengthens links between computing, communication, natural science, food systems and the history of knowledge without duplicating existing subject entries. Claims remain marked `editorial-review-pending`; references support traceability and further reading, not automatic verification. The batch is loaded additively by the existing application loader.


## Research Batch 008: twelve new collections and open textbook references

**Completed:** 29 November 2026  
**New collections:** 12  
**New subjects:** 48  
**New relationships:** 60  
**New source records:** 24

Batch 008 adds collections in data science, nursing and allied health, business administration, accounting and finance, public administration and policy, environmental conservation, Earth systems, astronomy and space science, world literature, research methods, chemistry and materials science, and economics and development studies. Each new subject has two subject-mapped academic textbook references from OpenStax. The linked textbook pages provide free downloadable PDF editions, with availability and formats controlled by the publisher.

**Editorial status:** review-pending. These are introductory subject entries with source pathways, not expert-reviewed articles. The source links do not imply that every statement has been independently verified. Claim-level provenance has not been asserted for this batch.


## Research Batch 009: PDF reading links for every subject

**Completed:** 29 November 2026  
**Subjects with a mapped PDF export:** 2,354  
**Unique PDF export links:** 1151

Every atlas subject now has a subject-mapped PDF reading link generated by Wikimedia's public REST PDF endpoint. Where multiple atlas entries use the same underlying Wikipedia article, they share one PDF record rather than creating duplicate links. These generated PDFs are provided for offline reading only: they are not independent evidence, peer-reviewed publications or a substitute for the subject's institutional, academic and primary references. The source panel keeps this distinction explicit.


## Research Batch 010: exact OpenStax topic links

**Completed:** 29 November 2026  
**Verified deep links:** 18

OpenStax references now open directly at the relevant chapter or section rather than at a book preface, maps appendix, or generic book page. Each record is mapped to one atlas subject. Incorrect World History links previously associated with World Literature were removed. OpenStax links are only shown where a relevant section exists; no link is fabricated for subjects outside the textbook's scope.
