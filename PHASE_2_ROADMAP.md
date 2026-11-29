# The Connection · Phase 2

**Phase 2 objective:** turn the large subject catalogue into a more dependable learning resource. The priority is editorial quality, evidence traceability, global context and meaningful relationships, not headline growth.

The work preserves the existing GitHub Pages architecture: static HTML, CSS, vanilla JavaScript and JSON. No backend, paid API or framework migration is required.

## Audited baseline

The automated content audit on 29 November 2026 reports:

| Measure | Current count |
| --- | ---: |
| Subjects | 2,866 |
| Collections | 565 |
| Relationships | 1,817 |
| Source-register records | 2,681 |
| Claim-level records | 415 |
| Historical milestones | 132 |
| Biographical profiles | 81 |

### Editorial status

| Status | Subjects | Meaning |
| --- | ---: | --- |
| Research-enriched | 216 | Rewritten against named references with claim-level provenance; independent review still pending |
| Review-pending | 958 | Existing entry awaiting a documented editorial review |
| Starter | 1,692 | Introductory outline requiring substantive research |

All 415 claim records remain marked `editorial-review-pending`. No subject is recorded as independently reviewed in the current audit.

### Important quality finding

The corrected template audit identifies 1,227 starter entries whose descriptions still use the generic “introduces one part of” template, alongside 502 Wikipedia search-only links. The earlier 475 figure came from an outdated phrase matcher and understated the template backlog. These are an explicit research backlog, not researched articles. These entries are retained as clearly labelled starter outlines, not represented as researched articles. The 500 generated PDF export records in the source register are alternate reading formats of Wikipedia material, not independent sources. Source-register size must never be treated as a quality score.

Structural checks currently pass: no duplicate subject IDs, duplicate source URLs, missing required subject fields or broken claim/source references were detected. The 29 November 2026 audit after Batch 019 reports 2,866 subjects, 565 collections, 1,817 relationships, 2,681 source records and 415 claim records.

## Phase 2 workstreams

1. **Editorial transparency:** retain editorial status metadata for internal quality tracking; keep the public Explore interface focused on browsing rather than status labels or filters.
2. **Research batches:** deepen existing starter and review-pending entries in auditable groups of no more than 25 subjects.
3. **Claim traceability:** connect each factual claim to the specific sources that support it; keep review state separate from subject status.
4. **Relationship quality:** improve explanatory labels and add only meaningful causal, historical, conceptual, methodological, technological or contextual links.
5. **Global coverage:** represent regions, communities and knowledge traditions beyond Europe and North America with the same evidence standards.
6. **Automated quality gates:** validate JSON, IDs, endpoints, sources, claim references, editorial statuses and boilerplate patterns on every push.
7. **Regression checks:** preserve search, collections, subject reader, timeline, saved topics and reading journeys as data grows.

## Research Batch 012 · proposed scope

The first Phase 2 research batch will deepen 25 existing starter subjects. It will not create duplicate subject records or inflate the catalogue count.

### Climate science (8)
- Climate system components
- Greenhouse effect
- Paleoclimate evidence
- Climate variability
- Extreme weather attribution
- Climate sensitivity
- Regional climate projections
- Climate observations

### Disaster risk and resilience (8)
- Hazard assessment
- Early warning systems
- Emergency management
- Community resilience
- Flood risk planning
- Cyclone preparedness
- Earthquake preparedness
- Disaster governance

### Water resources (5)
- Groundwater hydrology
- River basin planning
- Drinking water treatment
- Water quality monitoring
- Drought management

### Renewable energy systems (4)
- Solar photovoltaics
- Onshore wind energy
- Hydropower systems
- Renewable energy integration

### Research standard for Batch 012

- At least two independent, subject-specific references per subject where practical.
- Prefer IPCC assessments, peer-reviewed research, universities, scientific bodies, intergovernmental organisations and specialist public agencies.
- Use primary or official data for dates, measurements, standards and policy descriptions.
- Include South Asian and Bangladesh-relevant context where it genuinely clarifies the subject, without treating one region as representative of the world.
- Write original explanations. Record uncertainty and contested interpretations.
- Add two concise claim records per subject as a starting traceability layer, each linked to the exact source IDs that support it.
- Preserve each subject's `starter` status until the documented research pass is complete; then use `research-enriched` while independent review remains pending.
- Do not set `reviewed` without a separate documented editorial review.

## Research Batch 013 · Relationships and knowledge connections

- [x] Add 42 explanatory cross-disciplinary relationships linked to the 25 subjects enriched in Batch 012.
- [x] Connect climate evidence and processes to disaster-risk planning, water systems, ecosystems, geography and renewable energy.
- [x] Use directional labels that explain why two subjects are connected, rather than generic “related topic” labels.
- [x] Validate every endpoint against the existing subject catalogue and check for duplicate directed pairs.
- [x] Load the batch in the website and include it in both automated validation and the content-quality audit.

The records are navigation relationships, not independently reviewed factual claims. Their labels describe the connection and should be refined if subject-level editorial review identifies a more precise relationship.

## Research Batch 014 · Subject quality improvement

- [x] Refine nine existing water-resource and renewable-energy subjects without adding duplicate subject records.
- [x] Clarify operational limits, monitoring requirements, system trade-offs and decision-relevant context.
- [x] Add nine claim-level traceability records linked to the subject-specific institutional references already recorded in Batch 012.
- [x] Preserve source aliases and keep every new claim marked pending independent editorial review.
- [x] Integrate Batch 014 updates and claims into the website loader, structural validator and content-quality audit.

The batch reuses existing references rather than duplicating source-register entries. The revisions improve explanatory precision but do not constitute independent peer review.

## Delivery sequence

- [x] Add an automated editorial content audit to CI.
- [x] Keep editorial status metadata available for internal quality checks.
- [x] Remove public editorial-status filters and topic-card labels to keep browsing uncluttered.
- [x] Publish the Phase 2 research scope before editing the subject content.
- [x] Complete Batch 012 research and claim-level references for 25 existing subjects.
- [x] Improve or add only well-supported cross-disciplinary relationships (Batch 013: 42 explanatory links).
- [x] Run structural and editorial checks for Batch 013 and Batch 014; GitHub Actions integrity and Pages deployment completed successfully on 29 November 2026.
- [ ] Conduct independent review before marking any subject as reviewed.

## Research Batch 015 · Global knowledge coverage

- [x] Add six regionally grounded subjects covering Bangladesh, the Andes, Mexico, Ecuador and African pastoralist communities, plus a global framing of Indigenous forest stewardship.
- [x] Add 12 institutional references and 12 claim-level traceability records.
- [x] Include place-specific context and limitations; avoid treating distinct knowledge traditions as interchangeable or timeless.
- [x] Integrate Batch 015 subjects, sources and claims into the website loader, structural validator and content-quality audit.
- [ ] Conduct community-informed and independent editorial review before marking any claim or subject as reviewed.

The batch is a focused first step in global coverage, not an exhaustive survey of Indigenous or regional knowledge systems. Documentation should respect community rights, consent and knowledge ownership.

## Research Batch 016 · Regional knowledge systems

- [x] Add six place-specific subjects covering Sri Lanka, Kerala and Odisha in India, Tanzania, Kenya and São Tomé and Príncipe.
- [x] Add 12 institutional source records and 12 claim-level traceability records.
- [x] Document water-management, wetland farming, crop diversity, agroforestry and pastoral systems with contemporary pressures and local context.
- [x] Integrate Batch 016 into the website loader, structural validator and content-quality audit.
- [ ] Complete independent and community-informed review; do not mark claims as reviewed until that work is documented.

## Research Batch 017 · Bayesian statistics content upgrade

- [x] Replace generic starter text in three existing Bayesian Statistics subjects with substantive explanations.
- [x] Add six authoritative institutional and technical documentation sources.
- [x] Add six claim-level traceability records covering Bayesian updating, computation diagnostics and clinical-trial applications.
- [x] Integrate Batch 017 into the website loader, structural validator and content-quality audit.
- [ ] Complete independent statistical/editorial review; all six claims remain pending.

## Research Batch 018 · Human-Computer Interaction content remediation

- [x] Replace generic starter text in three existing Human-Computer Interaction subjects: foundations, research methods and applications.
- [x] Add five focused references from ACM SIGCHI, ISO, NIST and W3C.
- [x] Add six claim-level traceability records for HCI scope, human-centred design, research methods and web accessibility.
- [x] Correct the content-quality audit matcher so it detects the actual generic starter-description template; the earlier phrase matcher understated the backlog.
- [x] Integrate Batch 018 into the website loader, structural validator and content-quality audit.
- [ ] Complete independent HCI/editorial review; all six claims remain pending.

## Consolidated completion status

- [x] Complete the planned implementation batches 012–019.
- [x] Integrate each batch into the static website and automated data checks.
- [x] Run structural and content-quality audits on the complete data set (2,866 subjects; 1,817 relationships; 2,681 sources; 415 claims; zero structural failures).
- [x] Run GitHub Actions integrity checks and the production Pages deployment for the final implementation commit (both succeeded on 29 November 2026).
- [ ] Independent editorial and community review remains an external human task. It cannot be completed or represented as complete by automated code changes.

The implementation phase is complete. The atlas is not editorially certified: all 415 claim records remain pending independent review, and the corrected audit identifies 1,227 generic starter descriptions plus 502 Wikipedia search-only links that still require a sustained research and editorial programme.

## Sources used to establish the initial research direction

- IPCC AR6 Working Group I, [The Physical Science Basis](https://www.ipcc.ch/report/ar6/wg1/)
- NASA Science, [Evidence for climate change](https://science.nasa.gov/climate-change/evidence/)
- NASA Earth Observatory, [Paleoclimatology: Explaining the Evidence](https://science.nasa.gov/earth/earth-observatory/paleoclimatology-explaining-the-evidence/)
- WMO, [Early Warnings for All](https://wmo.int/site/frontline-of-climate-action/priorities/early-warnings-all)
- UNDRR, [Early Warnings for All](https://www.undrr.org/implementing-sendai-framework/sendai-framework-action/early-warnings-for-all)
- UNESCO, [United Nations World Water Development Report](https://www.unesco.org/reports/wwdr/en)
- WHO, [Guidelines for drinking-water quality](https://www.who.int/publications/i/item/9789240121225)
- IEA, [Renewables 2026](https://www.iea.org/reports/renewables-2026)
- IEA, [Integrating Solar and Wind](https://www.iea.org/reports/integrating-solar-and-wind)
- US Department of Energy, [Geothermal Basics](https://www.energy.gov/hgeo/geothermal/geothermal-basics)

These are starting points for source discovery, not a claim that all 25 subjects have already been researched or verified.

## Research Batch 019 · Data Science foundations

- [x] Replace all ten generic starter entries in the Data Science collection with subject-specific explanations.
- [x] Cover exploratory analysis, data wrangling, feature engineering, predictive modelling, visualisation, distributed data systems, governance, causal analysis, reproducibility and data storytelling.
- [x] Add 11 specialist and institutional references, including NIST/SEMATECH, Google for Developers, scikit-learn, Apache Hadoop, GO FAIR and The Turing Way.
- [x] Add ten claim-level records with source-level traceability; all remain pending independent editorial review.
- [x] Integrate Batch 019 into the static website loader, structural validator and content-quality audit.
- [ ] Conduct independent technical and editorial review before marking any claim or subject as reviewed.

The batch distinguishes prediction from causal inference, makes data leakage and held-out evaluation explicit, and treats governance and reproducibility as part of data work rather than optional extras.
