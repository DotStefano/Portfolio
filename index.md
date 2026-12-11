---
layout: default
---

I connect wet-lab experimentation with computational analysis to deliver rigorous, data-driven science. My current work bridges metallomics, genomics and statistics to study **gallbladder cancer**.

## Affiliations

<ul class="affiliations">
{% for a in site.affiliations %}
  <li>
    {% if a.logo %}<img src="{{ a.logo | relative_url }}" alt="{{ a.name }} logo">{% endif %}
    <span>{% if a.url %}<a href="{{ a.url }}" target="_blank" rel="noopener">{{ a.name }}</a>{% else %}{{ a.name }}{% endif %}<br><small>{{ a.place }}</small></span>
  </li>
{% endfor %}
</ul>

## About

- **Biotechnology Engineer.** Rational drug design, cell culture, organic synthesis and purification. Cellular and molecular biology, cell viability assays, and scientific documentation in LaTeX.
- **Master in Medical Sciences.** Cellular and molecular biology: PCR and RT-PCR, protein expression and purification. Data analysis and visualization in R and Python.
- **Doctoral researcher.** Dr. sc. hum. at Heidelberg University, focused on metallomics and genomics for gallbladder cancer prediction, combining laboratory work with statistical analysis.

## Biostatistics case studies

Four analyses, each fully reproducible in R: a transcriptomic study of gallbladder cancer progression, two methodological case studies in colorectal cancer, and a re-analysis of my own undergraduate thesis. The first three have full reports in English and Spanish.

### From gallstones to gallbladder cancer: a stage-wise transcriptomic analysis

<span class="tags">Bulk RNA-seq · limma-voom · GSEA · Replication · R</span>

How the gallbladder transcriptome changes from normal tissue to cholecystitis with stones, early cancer and advanced cancer (GEO GSE202479), modelled as a sex-adjusted ordinal trend with limma-voom and Hallmark pathways. The result was tested in five sensitivity analyses, checked for tissue composition, and replicated in three independent tumour-vs-adjacent cohorts (44 tumours, 42 controls).

- Inflammation comes first: interferon and TNF-α signalling rise at the cholecystitis stage and are already present in tissue around tumours.
- Transformation is proliferative: E2F, G2M and MYC targets rise with stage, survive every sensitivity analysis and replicate in all three cohorts (padj ≤ 1e-12), with 89–95 % of trend genes changing in the same direction.

<div class="carousel" aria-roledescription="carousel" aria-label="Figures from the gallbladder cancer project">
  <div class="carousel-track">
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="1 of 8">
      <a href="{{ '/projects/gbc-stage-progression/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/projects/gbc-stage-progression/img/dotplot.webp' | relative_url }}" alt="Hallmark pathways in the discovery trend and three validation cohorts" loading="lazy"></a>
      <figcaption>Hallmarks across four cohorts: proliferation up everywhere, inflammation inverted in tumour vs adjacent.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="2 of 8">
      <a href="{{ '/projects/gbc-stage-progression/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/projects/gbc-stage-progression/img/volcano.webp' | relative_url }}" alt="Volcano plot of the stage trend" loading="lazy"></a>
      <figcaption>Stage trend: 468 genes up and 841 down per stage step (FDR &lt; 0.10).</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="3 of 8">
      <a href="{{ '/projects/gbc-stage-progression/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/projects/gbc-stage-progression/img/heatmap.webp' | relative_url }}" alt="Heatmap of the top rising and falling genes by stage" loading="lazy"></a>
      <figcaption>Top 40 rising and 40 falling genes, samples ordered by stage.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="4 of 8">
      <a href="{{ '/projects/gbc-stage-progression/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/projects/gbc-stage-progression/img/trajectories.webp' | relative_url }}" alt="Expression of proliferation and smooth-muscle genes by stage" loading="lazy"></a>
      <figcaption>Proliferation genes rise step by step; smooth-muscle genes fall.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="5 of 8">
      <a href="{{ '/projects/gbc-stage-progression/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/projects/gbc-stage-progression/img/correlation.webp' | relative_url }}" alt="Sample-to-sample correlation matrix" loading="lazy"></a>
      <figcaption>Sample correlation: normals and cholecystitis form a block; outliers stand apart.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="6 of 8">
      <a href="{{ '/projects/gbc-stage-progression/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/projects/gbc-stage-progression/img/e2f_curves.webp' | relative_url }}" alt="GSEA running enrichment curves for E2F targets in four cohorts" loading="lazy"></a>
      <figcaption>E2F targets enriched in all four cohorts (NES 2.86–3.71).</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="7 of 8">
      <a href="{{ '/projects/gbc-stage-progression/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/projects/gbc-stage-progression/img/paired.webp' | relative_url }}" alt="Proliferation score in paired tumour and adjacent tissue" loading="lazy"></a>
      <figcaption>Proliferation higher in tumour than adjacent tissue in 10/10 and 15/20 patients.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="8 of 8">
      <a href="{{ '/projects/gbc-stage-progression/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/projects/gbc-stage-progression/img/chord.webp' | relative_url }}" alt="Chord diagram of replicated proliferation genes and their hallmarks" loading="lazy"></a>
      <figcaption>Replicated core: 20 proliferation genes up in all four cohorts.</figcaption>
    </figure>
  </div>
</div>

[Full report]({{ '/projects/gbc-stage-progression/' | relative_url }}) · [Versión en español]({{ '/projects/gbc-stage-progression/es.html' | relative_url }}) · [Code on GitHub](https://github.com/DotStefano/gbc-stage-progression-rnaseq)

### External validation of a prognostic model and the effect of censoring

<span class="tags">Survival analysis · Prediction models · Simulation · R</span>

A Cox model for overall survival in metastatic colorectal cancer, developed in the control arm of one Phase III trial (PRIME) and validated in another (XENOX), with patient-level data from Project Data Sphere. A simulation of artificial censoring then measures how much Harrell's C, Uno's C and the IPCW Brier score move with the amount and mechanism of censoring.

- Discrimination transported well (C ≈ 0.65), but predictions were too extreme (calibration slope 0.73); bootstrap shrinkage anticipated it and raised the slope to 0.93.
- Censoring shifted the metrics by 0.01–0.02, as much as the model's own optimism; modelling censoring removed ~75 % of the Brier bias.

<div class="carousel" aria-roledescription="carousel" aria-label="Figures from the external validation project">
  <div class="carousel-track">
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="1 of 5">
      <a href="{{ '/projects/mcrc-external-validation/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/projects/crc/mcrc-calibration.webp' | relative_url }}" alt="Calibration plot at 52 weeks in the external validation trial" loading="lazy"></a>
      <figcaption>Calibration at 52 weeks in the validation trial: predictions too extreme at high risk.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="2 of 5">
      <a href="{{ '/projects/mcrc-external-validation/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/projects/crc/mcrc-censoring.webp' | relative_url }}" alt="Concordance versus proportion censored under independent and risk-dependent censoring" loading="lazy"></a>
      <figcaption>Harrell's C and Uno's C as artificial censoring increases, under two mechanisms.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="3 of 5">
      <a href="{{ '/projects/mcrc-external-validation/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/projects/crc/mcrc-km.webp' | relative_url }}" alt="Kaplan-Meier overall survival in the development and validation trials" loading="lazy"></a>
      <figcaption>Overall survival in the development (Amgen) and validation (Sanofi) trials.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="4 of 5">
      <a href="{{ '/projects/mcrc-external-validation/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/projects/crc/mcrc-timevarying.webp' | relative_url }}" alt="Time-varying effects of ECOG and haemoglobin" loading="lazy"></a>
      <figcaption>Checking proportional hazards: time-varying effects of ECOG and haemoglobin.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="5 of 5">
      <a href="{{ '/projects/mcrc-external-validation/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/projects/crc/mcrc-excluded.webp' | relative_url }}" alt="Survival of excluded versus included patients in the validation trial" loading="lazy"></a>
      <figcaption>Survival of patients excluded vs included in the validation trial.</figcaption>
    </figure>
  </div>
</div>

[Full report]({{ '/projects/mcrc-external-validation/' | relative_url }}) · [Versión en español]({{ '/projects/mcrc-external-validation/es.html' | relative_url }}) · [Code on GitHub](https://github.com/DotStefano/crc-external-validation-censoring)

<small>This publication is based on research using information obtained from www.projectdatasphere.org, which is maintained by Project Data Sphere. Neither Project Data Sphere nor the owner(s) of any information from the web site have contributed to, approved or are in any way responsible for the contents of this publication. Data: Amgen, NCT00364013, [doi:10.34949/1m76-9m69](https://doi.org/10.34949/1m76-9m69); Sanofi, NCT00272051, [doi:10.34949/f89v-3y46](https://doi.org/10.34949/f89v-3y46).</small>

### Why prognostic gene signatures fail to replicate

<span class="tags">Gene expression · limma · LASSO · Validation design · R</span>

One recurrence signature for stage II–III colorectal cancer, built from three public GEO cohorts (757 patients) and evaluated twice: with shortcuts common in the literature, and with a strict, pre-specified pipeline (nested cross-validation, external validation, pre-set cut-point, comparison with stage, random-signature null).

- The naive evaluation looked publishable: AUC 0.78 and a Kaplan-Meier with HR 3.8, p = 4 × 10⁻¹³.
- Evaluated correctly, external AUC was 0.49, worse than most random 50-gene signatures, with no added value over stage. Leakage in gene selection alone cost 0.14 AUC.

<div class="carousel" aria-roledescription="carousel" aria-label="Figures from the gene signature project">
  <div class="carousel-track">
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="1 of 5">
      <a href="{{ '/projects/crc-gene-signature/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/projects/crc/signature-km.webp' | relative_url }}" alt="Kaplan-Meier curves for the same signature evaluated naively and rigorously" loading="lazy"></a>
      <figcaption>The same signature, naive (HR 3.8) vs rigorous (HR 1.3, p = 0.15).</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="2 of 5">
      <a href="{{ '/projects/crc-gene-signature/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/projects/crc/signature-auc.webp' | relative_url }}" alt="AUC by evaluation approach compared with random signatures" loading="lazy"></a>
      <figcaption>AUC by evaluation approach, against a null of random 50-gene signatures.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="3 of 5">
      <a href="{{ '/projects/crc-gene-signature/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/projects/crc/signature-volcano.webp' | relative_url }}" alt="Volcano plot of differential expression by relapse" loading="lazy"></a>
      <figcaption>Differential expression by relapse within 36 months (limma, adjusted for stage).</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="4 of 5">
      <a href="{{ '/projects/crc-gene-signature/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/projects/crc/signature-heatmap.webp' | relative_url }}" alt="Heatmap of the top 50 genes with clinical annotations" loading="lazy"></a>
      <figcaption>Top 50 genes with CIT subtype, MMR, stage and relapse annotations.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="5 of 5">
      <a href="{{ '/projects/crc-gene-signature/' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/projects/crc/signature-violins.webp' | relative_url }}" alt="Violin plots of the six top genes by relapse" loading="lazy"></a>
      <figcaption>The six top genes by relapse: real but small differences (AUC ≈ 0.6).</figcaption>
    </figure>
  </div>
</div>

[Full report]({{ '/projects/crc-gene-signature/' | relative_url }}) · [Versión en español]({{ '/projects/crc-gene-signature/es.html' | relative_url }}) · [Code on GitHub](https://github.com/DotStefano/colorectal-gene-signature-validation-pitfalls)

### Re-analysing my own undergraduate thesis: were these HSP90 inhibitors selective?

<span class="tags">Dose-response · Non-linear models · Power analysis · Data recovery · R</span>

In 2020 I designed, synthesised and tested two phenylthiazolo-naphthoquinone hybrids as HSP90 inhibitors, and concluded there was no selectivity between a breast cancer line and a non-cancerous one. The conclusion was right, but it was asserted rather than tested. Six years later I recovered the data from the published figures by pixel analysis, refitted the curves with a four-parameter log-logistic model, and put a confidence interval on every claim.

- The refit reproduces the published EC50 values, but the selectivity index is 0.58 (95 % CI 0.27–1.25): the compound is 1.7-fold *more* potent against the non-cancerous line, and the interval spans 1, so the direction is unresolved.
- The study had 34 % power. It could not answer its own question, and the re-analysis also surfaced two arithmetic errors in the original characterisation.

<div class="carousel" aria-roledescription="carousel" aria-label="Figures from the HSP90 re-analysis project">
  <div class="carousel-track">
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="1 of 3">
      <a href="https://github.com/DotStefano/hsp90-naphthoquinone-reanalysis" target="_blank" rel="noopener"><img src="{{ '/images/projects/hsp90/reanalysis.webp' | relative_url }}" alt="Refitted dose-response curves and EC50 values per replicate" loading="lazy"></a>
      <figcaption>Refitted curves with 95 % confidence bands, and the three EC50 replicates per cell line.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="2 of 3">
      <a href="https://github.com/DotStefano/hsp90-naphthoquinone-reanalysis" target="_blank" rel="noopener"><img src="{{ '/images/projects/hsp90/design.webp' | relative_url }}" alt="Bioisosteric replacement of the benzamide group by a phenylthiazole" loading="lazy"></a>
      <figcaption>The design: the naphthoquinone core is kept and the benzamide replaced by a phenylthiazole.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="3 of 3">
      <a href="https://github.com/DotStefano/hsp90-naphthoquinone-reanalysis" target="_blank" rel="noopener"><img src="{{ '/images/projects/hsp90/mechanism.webp' | relative_url }}" alt="HSP90 inhibition and oxidative stress as competing routes to apoptosis" loading="lazy"></a>
      <figcaption>Why the result makes sense: ROS from the naphthoquinone redox cycle would not spare a healthy cell.</figcaption>
    </figure>
  </div>
</div>

[Code on GitHub](https://github.com/DotStefano/hsp90-naphthoquinone-reanalysis)

## Tools

### Gallium: literature maps from keywords

<span class="tags">JavaScript · Literature review · Network visualization · Web app</span>

A browser tool to explore a research field as a network of papers. A keyword search, a DOI, a PMID or a dropped PDF builds the map live, either grouped by shared topics (MeSH terms and keywords) or by citation similarity to one paper. Papers and citations come from open sources such as PubMed, Europe PMC, OpenAlex, Semantic Scholar, Crossref, OpenCitations and iCite. It needs no server or account, and a dropped PDF is read in the browser.

- A collapsible list of the papers next to the map and a details panel for each one, with citation count, abstract and links to the paper.
- Year shading and a timeline filter, prior and derivative works, and the hidden links of each paper.
- Topic clusters with editable names and styles, links that can be cut to remove terms, and RIS or CSV export.
- Publication-ready export to PNG, PDF or PowerPoint, with a topic legend, figure caption and panel label.

<figure class="preview">
  <a href="https://dotstefano.github.io/Gallium/" target="_blank" rel="noopener">
    <img src="{{ '/images/projects/gallium.jpg' | relative_url }}" alt="Gallium showing a paper list, a citation network around a review on gallbladder cancer and the details of that paper" loading="lazy">
  </a>
  <figcaption>A citation map around a review on gallbladder cancer, with the paper list and details. Click to open the app.</figcaption>
</figure>

[Open the app](https://dotstefano.github.io/Gallium/) · [Code on GitHub](https://github.com/DotStefano/Gallium)

### PanelPress: multi-panel figures at journal size

<span class="tags">JavaScript · Scientific figures · Open source · Web app</span>

A browser tool to assemble multi-panel scientific figures at the exact width and height a journal asks for (Nature, Cell, Science, PLOS, Elsevier). Plots are dropped in from a folder and laid out with A, B, C labels, legends and journal-ready fonts. It checks that every panel stays sharp in print and exports to PNG, PDF, TIFF, PowerPoint or LaTeX. It runs entirely in the browser, so images never leave the computer, and it also works offline.

- Panel layouts from templates, equal grids for microscopy-style comparisons, or free placement with alignment guides.
- A quality check that reports each panel's real resolution at print size, minimum text size and a colour-blindness preview.

<figure class="preview">
  <a href="https://dotstefano.github.io/Panelpress/" target="_blank" rel="noopener">
    <img src="{{ '/images/projects/panelpress.png' | relative_url }}" alt="PanelPress interface with a three-panel figure at Nature's two-column width" loading="lazy">
  </a>
  <figcaption>The PanelPress interface. Click to open the app.</figcaption>
</figure>

[Open the app](https://dotstefano.github.io/Panelpress/) · [Code on GitHub](https://github.com/DotStefano/Panelpress)

### Prisma-flow: PRISMA 2020 diagrams without code

<span class="tags">JavaScript · Systematic reviews · LaTeX · Web app</span>

A browser tool to build the PRISMA 2020 flow diagram of a systematic review by editing the figure directly. Counts typed into the boxes update the totals and subtractions, a live check reports where the diagram differs from the template for new reviews, and the matching TikZ code appears below the figure. It needs no server or account.

- Editable boxes, arrows and phase blocks, with an optional column for studies found by other methods.
- LaTeX code as a snippet or a full document, and export to PDF with embedded fonts, SVG, PNG or PowerPoint.

<figure class="preview">
  <a href="https://dotstefano.github.io/Prisma-flow/" target="_blank" rel="noopener">
    <img src="{{ '/images/projects/prisma-flow.png' | relative_url }}" alt="Prisma-flow editor showing a PRISMA 2020 flow diagram with example counts" loading="lazy">
  </a>
  <figcaption>The editor with example counts. Click to open the app.</figcaption>
</figure>

[Open the app](https://dotstefano.github.io/Prisma-flow/) · [Code on GitHub](https://github.com/DotStefano/Prisma-flow)

### Emerald: a research project's folders as a tree

<span class="tags">JavaScript · d3 · Google Drive API · WebDAV · Web app</span>

A browser tool that draws a whole folder, with all its subfolders, as one interactive tree. Clicking a folder shows what is inside, and clicking a file opens it in place. It reads Google Drive, a WebDAV server such as Nextcloud, ownCloud, Seafile or Synology, or a folder on the computer; Dropbox and OneDrive work once their app keys are set. It has no server of its own: files go straight from the cloud or the disk to the browser.

- Built-in readers for the files of a research project: PDF, R Markdown and Quarto chunk by chunk, R scripts, Sweave, Jupyter notebooks, BibTeX, Excel and CSV, Markdown and images.
- Statuses (draft, in review, submitted…), tags, groups, deadlines, favorites and sticky notes, saved with the folder so they look the same on any computer.
- Several folders in tabs, colour themes, a minimap, keyboard navigation, copy-path buttons and PNG or SVG export of the tree.

<figure class="preview">
  <a href="https://dotstefano.github.io/Emerald/" target="_blank" rel="noopener">
    <img src="{{ '/images/projects/emerald.png' | relative_url }}" alt="Emerald showing a doctorate folder as a tree on a green canvas, with the contents of one folder open and a second tab" loading="lazy">
  </a>
  <figcaption>A doctorate folder as a tree, with one folder's contents open. Click to open the app.</figcaption>
</figure>

[Open the app](https://dotstefano.github.io/Emerald/) · [Code on GitHub](https://github.com/DotStefano/Emerald)

### Refspider: clickable citations in academic PDFs

<span class="tags">Python · PyMuPDF · Desktop app · Open source</span>

A desktop app that turns the citations, figure mentions and table mentions of an academic PDF into clickable links. It creates a copy of the document in which each citation jumps to its entry in the reference list, and each mention of a figure or table jumps to its caption.

- Handles citations in brackets, parentheses or superscript.
- Runs on the user's own computer, so documents are never uploaded. Available for macOS, Windows and Linux; the interface is in Spanish.

<figure class="preview">
  <a href="https://github.com/DotStefano/Refspider" target="_blank" rel="noopener">
    <img src="{{ '/images/projects/refspider.png' | relative_url }}" alt="Refspider landing page with its spider logo and download buttons" loading="lazy">
  </a>
  <figcaption>The Refspider landing page. Click to see the project.</figcaption>
</figure>

[Download](https://github.com/DotStefano/Refspider/releases/latest) · [Code on GitHub](https://github.com/DotStefano/Refspider)

### Blobby: a bot that posts about R and biostatistics

<span class="tags">Python · R · GitHub Actions · Generative AI · Data visualization</span>

An automated account that publishes one item a day on R, data visualization or biostatistics: R tips, chart comparisons, colour-blind-safe palettes, books and papers. Python runs it on GitHub Actions, an AI model writes the text, and each post waits in a queue so it can be reviewed before going out.

- Side-by-side R comparisons are executed before posting; the AI code runs in an isolated job with no access to secrets or the repository.
- Chart figures are drawn in Python from simulated data, and palettes are previewed under simulated colour-vision deficiency.

<div class="carousel" aria-roledescription="carousel" aria-label="Blobby chart comparisons">
  <div class="carousel-track">
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="1 of 2">
      <a href="https://x.com/BlobbyRstats" target="_blank" rel="noopener"><img src="{{ '/images/projects/blobby-raincloud.png' | relative_url }}" alt="Cartoon comparison of a bar chart and a raincloud plot for the same two groups" loading="lazy"></a>
      <figcaption>Bar chart vs raincloud plot for the same two groups.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="2 of 2">
      <a href="https://x.com/BlobbyRstats" target="_blank" rel="noopener"><img src="{{ '/images/projects/blobby-heatmap.png' | relative_url }}" alt="Cartoon comparison of a correlation table and the same values as a heatmap" loading="lazy"></a>
      <figcaption>Correlation table vs the same values as a heatmap.</figcaption>
    </figure>
  </div>
</div>

[Follow Blobby on X](https://x.com/BlobbyRstats) · [Bluesky](https://bsky.app/profile/blobbyrstats.bsky.social)

## Projects

A selection of ongoing and past initiatives where I applied biology, statistics and reproducible tooling.

**Gallbladder cancer metallomics** (Research, Statistics)
Integrative analysis of trace-metal and genomic data to predict gallbladder cancer risk in patients with gallstone disease. Doctoral project in progress.

**[Code Summary](https://github.com/DotStefano/Code_summary)** (R, RMarkdown)
RMarkdown template with light and dark themes for clear, reproducible code documentation.

**[Dose-Response Animations](https://github.com/DotStefano/Gif-your-dose-response)** (Python)
Python tool that generates animated Hill-equation dose-response curves, showing the shift in EC50 after treatment.

**[Boxplots in R](https://github.com/DotStefano/Boxplot-in-R)** (R)
Examples of boxplot construction and styling in R for clear comparisons between groups.

## Presentation templates

Two Madrid-theme Beamer templates for academic presentations, built with Fira Sans and optimized for XeLaTeX on Overleaf.

### Palette 1: Navy and Gold

High-contrast navy with golden accents. Includes a design reference slide and sections for Introduction, Methods, Results and Discussion.
[GitHub](https://github.com/DotStefano/Beamer-template/tree/main/Paleta-1-Navy-Gold) · [Open in Overleaf](https://www.overleaf.com/docs?snip_uri=https://raw.githubusercontent.com/DotStefano/Beamer-template/main/Paleta-1-Navy-Gold/Paleta_1_Navy_Gold.tex)

<div class="carousel" aria-roledescription="carousel" aria-label="Palette 1, Navy and Gold slides">
  <div class="carousel-track">
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="1 of 14">
      <a href="{{ '/assets/pdf/Paleta_1_Navy_Gold.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette1-01.webp' | relative_url }}" alt="Palette 1, Navy and Gold: slide 1" loading="lazy"></a>
      <figcaption>Slide 1 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="2 of 14">
      <a href="{{ '/assets/pdf/Paleta_1_Navy_Gold.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette1-02.webp' | relative_url }}" alt="Palette 1, Navy and Gold: slide 2" loading="lazy"></a>
      <figcaption>Slide 2 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="3 of 14">
      <a href="{{ '/assets/pdf/Paleta_1_Navy_Gold.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette1-03.webp' | relative_url }}" alt="Palette 1, Navy and Gold: slide 3" loading="lazy"></a>
      <figcaption>Slide 3 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="4 of 14">
      <a href="{{ '/assets/pdf/Paleta_1_Navy_Gold.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette1-04.webp' | relative_url }}" alt="Palette 1, Navy and Gold: slide 4" loading="lazy"></a>
      <figcaption>Slide 4 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="5 of 14">
      <a href="{{ '/assets/pdf/Paleta_1_Navy_Gold.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette1-05.webp' | relative_url }}" alt="Palette 1, Navy and Gold: slide 5" loading="lazy"></a>
      <figcaption>Slide 5 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="6 of 14">
      <a href="{{ '/assets/pdf/Paleta_1_Navy_Gold.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette1-06.webp' | relative_url }}" alt="Palette 1, Navy and Gold: slide 6" loading="lazy"></a>
      <figcaption>Slide 6 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="7 of 14">
      <a href="{{ '/assets/pdf/Paleta_1_Navy_Gold.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette1-07.webp' | relative_url }}" alt="Palette 1, Navy and Gold: slide 7" loading="lazy"></a>
      <figcaption>Slide 7 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="8 of 14">
      <a href="{{ '/assets/pdf/Paleta_1_Navy_Gold.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette1-08.webp' | relative_url }}" alt="Palette 1, Navy and Gold: slide 8" loading="lazy"></a>
      <figcaption>Slide 8 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="9 of 14">
      <a href="{{ '/assets/pdf/Paleta_1_Navy_Gold.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette1-09.webp' | relative_url }}" alt="Palette 1, Navy and Gold: slide 9" loading="lazy"></a>
      <figcaption>Slide 9 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="10 of 14">
      <a href="{{ '/assets/pdf/Paleta_1_Navy_Gold.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette1-10.webp' | relative_url }}" alt="Palette 1, Navy and Gold: slide 10" loading="lazy"></a>
      <figcaption>Slide 10 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="11 of 14">
      <a href="{{ '/assets/pdf/Paleta_1_Navy_Gold.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette1-11.webp' | relative_url }}" alt="Palette 1, Navy and Gold: slide 11" loading="lazy"></a>
      <figcaption>Slide 11 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="12 of 14">
      <a href="{{ '/assets/pdf/Paleta_1_Navy_Gold.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette1-12.webp' | relative_url }}" alt="Palette 1, Navy and Gold: slide 12" loading="lazy"></a>
      <figcaption>Slide 12 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="13 of 14">
      <a href="{{ '/assets/pdf/Paleta_1_Navy_Gold.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette1-13.webp' | relative_url }}" alt="Palette 1, Navy and Gold: slide 13" loading="lazy"></a>
      <figcaption>Slide 13 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="14 of 14">
      <a href="{{ '/assets/pdf/Paleta_1_Navy_Gold.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette1-14.webp' | relative_url }}" alt="Palette 1, Navy and Gold: slide 14" loading="lazy"></a>
      <figcaption>Slide 14 of 14. Click to open the full PDF.</figcaption>
    </figure>
  </div>
</div>

### Palette 2: Blue and Red

Classic academic blue tones with a red accent, following the same structure as Palette 1.
[GitHub](https://github.com/DotStefano/Beamer-template/tree/main/Paleta-2-Blue-Red) · [Open in Overleaf](https://www.overleaf.com/docs?snip_uri=https://raw.githubusercontent.com/DotStefano/Beamer-template/main/Paleta-2-Blue-Red/template_beamer_alt.tex)

<div class="carousel" aria-roledescription="carousel" aria-label="Palette 2, Blue and Red slides">
  <div class="carousel-track">
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="1 of 14">
      <a href="{{ '/assets/pdf/Paleta_2_Blue_Red.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette2-01.webp' | relative_url }}" alt="Palette 2, Blue and Red: slide 1" loading="lazy"></a>
      <figcaption>Slide 1 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="2 of 14">
      <a href="{{ '/assets/pdf/Paleta_2_Blue_Red.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette2-02.webp' | relative_url }}" alt="Palette 2, Blue and Red: slide 2" loading="lazy"></a>
      <figcaption>Slide 2 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="3 of 14">
      <a href="{{ '/assets/pdf/Paleta_2_Blue_Red.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette2-03.webp' | relative_url }}" alt="Palette 2, Blue and Red: slide 3" loading="lazy"></a>
      <figcaption>Slide 3 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="4 of 14">
      <a href="{{ '/assets/pdf/Paleta_2_Blue_Red.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette2-04.webp' | relative_url }}" alt="Palette 2, Blue and Red: slide 4" loading="lazy"></a>
      <figcaption>Slide 4 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="5 of 14">
      <a href="{{ '/assets/pdf/Paleta_2_Blue_Red.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette2-05.webp' | relative_url }}" alt="Palette 2, Blue and Red: slide 5" loading="lazy"></a>
      <figcaption>Slide 5 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="6 of 14">
      <a href="{{ '/assets/pdf/Paleta_2_Blue_Red.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette2-06.webp' | relative_url }}" alt="Palette 2, Blue and Red: slide 6" loading="lazy"></a>
      <figcaption>Slide 6 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="7 of 14">
      <a href="{{ '/assets/pdf/Paleta_2_Blue_Red.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette2-07.webp' | relative_url }}" alt="Palette 2, Blue and Red: slide 7" loading="lazy"></a>
      <figcaption>Slide 7 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="8 of 14">
      <a href="{{ '/assets/pdf/Paleta_2_Blue_Red.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette2-08.webp' | relative_url }}" alt="Palette 2, Blue and Red: slide 8" loading="lazy"></a>
      <figcaption>Slide 8 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="9 of 14">
      <a href="{{ '/assets/pdf/Paleta_2_Blue_Red.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette2-09.webp' | relative_url }}" alt="Palette 2, Blue and Red: slide 9" loading="lazy"></a>
      <figcaption>Slide 9 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="10 of 14">
      <a href="{{ '/assets/pdf/Paleta_2_Blue_Red.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette2-10.webp' | relative_url }}" alt="Palette 2, Blue and Red: slide 10" loading="lazy"></a>
      <figcaption>Slide 10 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="11 of 14">
      <a href="{{ '/assets/pdf/Paleta_2_Blue_Red.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette2-11.webp' | relative_url }}" alt="Palette 2, Blue and Red: slide 11" loading="lazy"></a>
      <figcaption>Slide 11 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="12 of 14">
      <a href="{{ '/assets/pdf/Paleta_2_Blue_Red.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette2-12.webp' | relative_url }}" alt="Palette 2, Blue and Red: slide 12" loading="lazy"></a>
      <figcaption>Slide 12 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="13 of 14">
      <a href="{{ '/assets/pdf/Paleta_2_Blue_Red.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette2-13.webp' | relative_url }}" alt="Palette 2, Blue and Red: slide 13" loading="lazy"></a>
      <figcaption>Slide 13 of 14. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="14 of 14">
      <a href="{{ '/assets/pdf/Paleta_2_Blue_Red.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/palette2-14.webp' | relative_url }}" alt="Palette 2, Blue and Red: slide 14" loading="lazy"></a>
      <figcaption>Slide 14 of 14. Click to open the full PDF.</figcaption>
    </figure>
  </div>
</div>

## CV LaTeX template

A minimalist, black-and-white, ATS-friendly CV template with modular sections and FontAwesome icons. Easy to adapt for academic, research or industry profiles.
[View on GitHub](https://github.com/DotStefano/Simple-CV) · [Read in Overleaf](https://www.overleaf.com/read/ngrzswrvzptb#987500)

<div class="carousel" aria-roledescription="carousel" aria-label="CV template pages">
  <div class="carousel-track">
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="1 of 2">
      <a href="{{ '/assets/pdf/Simple_CV.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/cv-01.webp' | relative_url }}" alt="CV LaTeX template: page 1" loading="lazy"></a>
      <figcaption>Page 1 of 2. Click to open the full PDF.</figcaption>
    </figure>
    <figure class="carousel-slide" aria-roledescription="slide" aria-label="2 of 2">
      <a href="{{ '/assets/pdf/Simple_CV.pdf' | relative_url }}" target="_blank" rel="noopener"><img src="{{ '/images/previews/slides/cv-02.webp' | relative_url }}" alt="CV LaTeX template: page 2" loading="lazy"></a>
      <figcaption>Page 2 of 2. Click to open the full PDF.</figcaption>
    </figure>
  </div>
</div>

## Contact

Send me a message and I will reply as soon as possible.

<form id="contact-form" class="contact" method="POST" action="https://formspree.io/f/xovpbpzk">
  <label for="name">Name</label>
  <input type="text" name="name" id="name" required autocomplete="name">

  <label for="email">Email</label>
  <input type="email" name="_replyto" id="email" required autocomplete="email">

  <label for="subject">Subject</label>
  <input type="text" name="subject" id="subject">

  <label for="message">Message</label>
  <textarea name="message" id="message" rows="6" required></textarea>

  <button type="submit">Send message</button>
  <button type="reset">Clear</button>
</form>
<p id="status" role="status" aria-live="polite"></p>

<script>
  const form = document.getElementById("contact-form");
  const status = document.getElementById("status");
  if (form && status) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });
        if (response.ok) {
          status.textContent = "Message sent. Thank you!";
          form.reset();
        } else {
          status.textContent = "There was a problem sending the message. Please try again.";
        }
      } catch (error) {
        status.textContent = "Network error. Please try again.";
      }
    });
  }
</script>
