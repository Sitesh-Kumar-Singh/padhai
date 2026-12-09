/* Revision flashcards: Animal and Microbial Biotechnology.
   Markup: x^{2} power, C_{s} subscript, **bold**, \n new line. Add new cards at the END of a topic. */
(function (D) {
  // ---------------- Animal Biotechnology ----------------
  D['pam-animal-cell-culture-media-conditions'] = [
    ['Standard animal cell culture conditions', '37 °C, 5% CO_{2}, pH 7.2–7.4 (bicarbonate buffer needs the CO_{2}), humidified incubator, osmolality 280–320 mOsm/kg.'],
    ['Common media', 'Eagle’s MEM, DMEM (richer in glucose and amino acids), RPMI-1640 (lymphocytes and hybridomas), Ham’s F12, IMDM, F12/DMEM mix. All contain amino acids, glucose, vitamins, inorganic salts, often glutamine and pyruvate.'],
    ['Role of serum (usually 5–10% FBS)', 'Supplies growth factors and hormones, attachment factors (fibronectin, vitronectin), carrier proteins (albumin, transferrin), protease inhibitors, lipids. Drawbacks: costly, batch variation, contamination risk ⇒ serum-free and chemically defined media.'],
    ['Phenol red and HEPES', 'Phenol red: pH indicator (red ≈ 7.4, yellow acidic, purple alkaline).\nHEPES: buffer that works without CO_{2} (useful outside the incubator).'],
    ['Primary culture, finite and continuous cell lines', 'Primary: straight from tissue, mixed, short-lived.\nFinite cell line: limited divisions (Hayflick limit, ~50 for human fibroblasts).\nContinuous (immortal) line: transformed or immortalised, e.g. HeLa, CHO, HEK293, Vero, NS0, MDCK.'],
    ['Main waste products', 'Lactate (from glucose; lowers pH) and ammonia (from glutamine; toxic and alters glycosylation). Controlled by fed-batch feeding, glutamine substitutes (glutamate, GlutaMAX) and perfusion.'],
    ['Contamination checks', 'Bacteria and fungi (turbidity, pH change), mycoplasma (no cell wall, invisible by light microscopy — detect by PCR or DAPI/Hoechst staining), viruses, and cross-contamination with other cell lines (confirm identity by STR profiling and karyotyping).'],
    ['Viability counting', 'Trypan blue exclusion on a haemocytometer: dead cells stain blue.\nViability = live ÷ total × 100.\nCells/mL = mean count per large square × 10^{4} × dilution.'],
    ['Subculturing adherent cells', 'Wash with PBS (no Ca²⁺/Mg²⁺) ⇒ trypsin-EDTA ⇒ neutralise with serum-containing medium ⇒ split at a set ratio. Passage number and split ratio are recorded; keep cells below full confluence.'],
    ['Metabolic assays for proliferation and toxicity', 'MTT and XTT (mitochondrial dehydrogenase, formazan colour), alamarBlue (resazurin), LDH release (membrane damage), BrdU or ^{3}H-thymidine (DNA synthesis), ATP luminescence.']
  ];
  D['pam-cell-tissue-preservation'] = [
    ['Cryopreservation protocol', 'Add 5–10% DMSO or glycerol in medium with serum ⇒ cool slowly at about −1 °C per minute (Mr Frosty or controlled-rate freezer) ⇒ transfer to liquid nitrogen (−196 °C, vapour phase). Thaw rapidly at 37 °C and dilute the cryoprotectant at once.'],
    ['Why slow cooling and cryoprotectants?', 'Slow cooling lets water leave the cell, avoiding intracellular ice crystals; cryoprotectants lower the freezing point and reduce solute damage. DMSO and glycerol penetrate cells; sucrose, trehalose and PVP act outside.'],
    ['Vitrification', 'Very fast cooling with high cryoprotectant concentration so water becomes a glass without ice. Used for oocytes, embryos and plant shoot tips.'],
    ['Cell banking', 'Master cell bank (MCB) made from an early passage; working cell bank (WCB) derived from it for routine production, so every batch starts from a similar passage. Required for regulated biologics.'],
    ['Other preservation options', 'Short term: 4 °C or liquid nitrogen vapour. Lyophilisation works for bacteria and yeast, not for animal cells. Microbial stocks: 20–50% glycerol at −80 °C.']
  ];
  D['pam-anchorage-dependent-culture-kinetics'] = [
    ['Anchorage-dependent vs independent cells', 'Dependent: need a surface to attach and spread (fibroblasts, Vero, MDCK, most primary cells).\nIndependent: grow in suspension (hybridomas, lymphoblastoid lines, CHO and NS0 adapted to suspension, transformed cells).'],
    ['Contact inhibition', 'Normal adherent cells stop dividing at confluence (monolayer). Transformed cells lose this and pile up into multilayered foci; basis of the transformation assay.'],
    ['Attachment factors and surfaces', 'Fibronectin, vitronectin, collagen, laminin, gelatin, poly-L-lysine; tissue-culture-treated (plasma-charged) polystyrene. Integrins bind the RGD motif.'],
    ['Population doubling time', 't_{d} = t·ln2 / ln(N/N_{0}). Animal cells 18–48 h (CHO ≈ 20 h), far slower than bacteria, so cultures must stay sterile for weeks.'],
    ['Growth phases and plateau density', 'Lag (attachment) ⇒ exponential ⇒ plateau (confluence or nutrient limit). Saturation density is per unit area for adherent cells and per volume for suspension cells.'],
    ['Scale-up routes for adherent cells', 'Roller bottles, multi-tray stacks (Cell Factory), hollow-fibre and fixed/packed-bed reactors (Fibra-Cel), microcarriers in stirred tanks, wave bags, and single-use bioreactors.'],
    ['Perfusion vs batch vs fed-batch for animal cells', 'Batch: simple, low density.\nFed-batch: industry standard for monoclonal antibodies, high titre.\nPerfusion: continuous medium exchange with cell retention (ATF, TFF, spin filter), very high density, better for unstable products.']
  ];
  D['pam-micro-macrocarrier-culture'] = [
    ['Microcarriers', 'Small beads 100–300 µm, density slightly above 1 g/cm^{3}, on which adherent cells grow while the beads are gently stirred. Very high surface area per volume (a few g/L gives thousands of cm^{2}). Introduced by van Wezel (1967, DEAE-Sephadex).'],
    ['Types of microcarriers', 'Cytodex 1 (positively charged dextran), Cytodex 3 (collagen-coated), gelatin (Cultispher, macroporous), polystyrene, glass-coated, and Corning Synthemax for stem cells.'],
    ['Macroporous carriers', 'Larger particles (0.5–5 mm) with internal pores where cells grow protected from shear; used in packed and fluidised beds; much higher cell density but harder mass transfer and cell harvest.'],
    ['Protecting animal cells from shear and bubbles', 'No cell wall, so use low-shear impellers (marine, pitched blade), low tip speed, bubble-free aeration (membrane or headspace) or surfactant Pluronic F-68, and antifoam to stop flotation damage at the bubble surface.'],
    ['Bead-to-bead transfer', 'Cells can migrate to fresh carriers added to the reactor, so the culture can be scaled up without trypsinisation.']
  ];
  D['pam-hybridoma-technology'] = [
    ['Steps of hybridoma production', 'Immunise a mouse ⇒ harvest spleen B cells ⇒ fuse with HGPRT⁻ myeloma cells using PEG (or electrofusion) ⇒ select in HAT medium ⇒ screen supernatants by ELISA ⇒ clone by limiting dilution ⇒ expand and freeze; produce in vitro or as ascites.'],
    ['Why HAT medium selects hybrids', 'Aminopterin blocks de novo nucleotide synthesis, so cells must use the salvage pathway with hypoxanthine (needs HGPRT) and thymidine (needs TK). Myeloma cells are HGPRT⁻ and die; unfused B cells die of their own accord; only fused hybrids both survive and keep dividing.'],
    ['Why myeloma cells are used', 'They are immortal and grow well, and the chosen lines (Sp2/0, NS0, P3-X63) secrete no antibody of their own, so the hybridoma makes only the B cell’s antibody.'],
    ['Limiting dilution cloning', 'Dilute so that each well gets about 0.3–0.5 cells (Poisson statistics), making it very likely that a growing well came from one cell, hence a monoclonal line.'],
    ['Köhler and Milstein', '1975: first monoclonal antibodies by hybridoma; Nobel Prize 1984 (with Jerne).'],
    ['Human and humanised antibodies', 'Mouse mAbs cause HAMA responses, so therapeutic antibodies are chimeric (-ximab), humanised by CDR grafting (-zumab) or fully human from phage display or transgenic mice (-umab).']
  ];
  D['pam-stem-cells'] = [
    ['Levels of potency', 'Totipotent: whole organism plus placenta (zygote, early blastomeres)\nPluripotent: all three germ layers (ES cells, iPSCs)\nMultipotent: several cell types of one lineage (haematopoietic, mesenchymal)\nOligopotent and unipotent: few or one type'],
    ['Embryonic stem cells', 'From the inner cell mass of the blastocyst. Mouse ES by Evans and Kaufman (1981), human by Thomson (1998). Mouse ES kept undifferentiated with LIF (and feeder cells); core markers Oct4, Sox2, Nanog, SSEA and alkaline phosphatase.'],
    ['Induced pluripotent stem cells', 'Yamanaka (2006, mouse; 2007, human): adult cells reprogrammed by Oct4, Sox2, Klf4 and c-Myc (OSKM). Avoids embryo use and gives patient-matched cells; Nobel 2012 with Gurdon.'],
    ['Adult (somatic) stem cells', 'Haematopoietic (bone marrow, CD34⁺; used in transplants), mesenchymal (bone, cartilage, fat; CD73/90/105⁺), neural, intestinal crypt, epidermal, limbal.'],
    ['Pluripotency tests', 'In vitro: embryoid body formation and markers for all three germ layers.\nIn vivo: teratoma formation; in mice also chimera contribution and germline transmission; strictest is tetraploid complementation.'],
    ['Niche and asymmetric division', 'Stem cells sit in a niche whose signals keep them undifferentiated; asymmetric division gives one stem cell and one differentiating daughter, so the pool is maintained.'],
    ['Therapeutic uses and concerns', 'Uses: bone-marrow transplant, corneal and skin grafts, disease modelling, drug screening, cell therapy trials (retina, Parkinson’s).\nConcerns: teratoma risk, immune rejection, genetic instability, ethics of embryo use, unproven clinics.']
  ];
  D['pam-animal-cloning'] = [
    ['Somatic cell nuclear transfer', 'Nucleus of a somatic cell is put into an enucleated oocyte, activated electrically or chemically, cultured to blastocyst and transferred to a surrogate mother. The donor cell is usually starved into G0 to match the oocyte.'],
    ['Dolly the sheep', 'Wilmut and Campbell, Roslin Institute, born 1996 (announced 1997): first mammal cloned from an adult somatic cell (mammary gland cell of a Finn Dorset ewe). Showed that differentiation is reversible.'],
    ['Reproductive vs therapeutic cloning', 'Reproductive: produce a whole animal.\nTherapeutic: produce blastocysts to derive patient-matched embryonic stem cells, not a baby.'],
    ['Earlier nuclear transfer work', 'Briggs and King (frogs, 1952), Gurdon (Xenopus from intestinal cells, 1962) showed nuclear reprogramming; Willadsen cloned sheep from embryonic cells (1986).'],
    ['Problems with cloning', 'Very low efficiency (often < 5% to live birth), incomplete epigenetic reprogramming, imprinting errors, large offspring syndrome, placental defects, higher neonatal loss.'],
    ['Uses of animal cloning', 'Multiplying elite livestock, making transgenic founder animals, conservation of rare breeds, pig organs for xenotransplantation, and research models.']
  ];
  D['pam-transgenic-knockout-knock-in-animals'] = [
    ['Ways to make transgenic animals', 'Pronuclear microinjection (random integration, Gordon and Ruddle 1980), ES-cell gene targeting with blastocyst injection, retro- and lentiviral vectors, sperm-mediated transfer, SCNT with edited donor cells, and CRISPR injection into zygotes (fastest today).'],
    ['Making a knockout mouse by ES-cell targeting', 'Targeting vector with homologous arms, neo^{R} inside the gene (positive selection with G418) and HSV-tk outside the arms (negative selection with ganciclovir) ⇒ screen ES clones for homologous recombination ⇒ inject into blastocyst ⇒ chimeric mouse ⇒ breed for germline transmission ⇒ intercross for homozygotes. Capecchi, Evans and Smithies: Nobel 2007.'],
    ['Knockout vs knock-in vs knockdown', 'Knockout: gene disrupted (null).\nKnock-in: defined sequence placed at a chosen locus (point mutation, reporter, humanised gene).\nKnockdown: expression reduced, not removed (RNAi, antisense, shRNA).'],
    ['Conditional and inducible knockouts', 'Cre–loxP (or FLP–FRT): a floxed gene is deleted only in cells expressing Cre, so tissue-specific promoters give spatial control and CreER with tamoxifen gives temporal control. Avoids embryonic lethality.'],
    ['Transgenic animal examples', 'OncoMouse (first patented animal), Tracy the sheep (α1-antitrypsin in milk), ATryn goat (antithrombin; first approved animal-produced drug), knockout mice for disease models, GloFish, AquAdvantage salmon (growth-hormone construct), GalSafe pigs.'],
    ['Pharming in milk', 'Mammary-specific promoters (β-casein, whey acidic protein) drive secretion of recombinant protein into milk, which is easy to collect in large volumes.'],
    ['Checking the transgene and its expression', 'PCR and Southern blot for integration and copy number, splinkerette or inverse PCR for the insertion site, RT-PCR or western for expression, phenotype analysis, and breeding to establish a stable line.']
  ];
  // ---------------- Microbial Biotechnology ----------------
  D['pam-biomass-metabolite-production'] = [
    ['Primary vs secondary metabolites', 'Primary: made during growth (trophophase) and needed for it — ethanol, organic acids, amino acids, vitamins, nucleotides.\nSecondary: made mainly in the stationary phase (idiophase) and not needed for growth — antibiotics, pigments, toxins, alkaloids.'],
    ['Industrial organisms and their products', 'Ethanol: Saccharomyces cerevisiae, Zymomonas mobilis\nCitric acid: Aspergillus niger\nGlutamic acid and lysine: Corynebacterium glutamicum\nLactic acid: Lactobacillus\nPenicillin: Penicillium chrysogenum\nStreptomycin: Streptomyces griseus\nVitamin B12: Propionibacterium, Pseudomonas\nRiboflavin: Ashbya gossypii'],
    ['Single-cell protein', 'Microbial biomass used as protein feed or food: Candida and Pichia on molasses, Methylophilus on methanol (Pruteen), Fusarium venenatum (Quorn mycoprotein), Spirulina. Issue: high nucleic acid content needs reduction.'],
    ['Baker’s yeast production', 'Fed-batch aerobic culture on molasses with controlled feeding to avoid the Crabtree effect (ethanol formation), ammonia for nitrogen and pH control, then centrifugation, filter pressing and drying.'],
    ['Biofuels', 'Bioethanol (first generation from sugar and starch; second generation from lignocellulose after pretreatment and cellulase hydrolysis), biodiesel (transesterification, or lipids from microalgae and Yarrowia), biogas (methane by anaerobic digestion), biobutanol and biohydrogen (Clostridium).'],
    ['Bioplastics', 'PHB and PHA accumulated as granules by Alcaligenes eutrophus (Ralstonia) under nutrient limitation with excess carbon; PLA from microbial lactic acid.'],
    ['Why fed-batch is so common in industry', 'Avoids substrate inhibition and overflow metabolism (Crabtree in yeast, acetate in E. coli), lets growth be matched to oxygen transfer and cooling limits, and reaches high cell density and titre.'],
    ['Downstream route for an intracellular vs extracellular product', 'Extracellular: separate cells (filtration or centrifugation) ⇒ concentrate ⇒ purify.\nIntracellular: harvest cells ⇒ disrupt ⇒ clarify debris ⇒ purify ⇒ polish. Intracellular products cost more to recover.']
  ];
  D['pam-recombinant-protein-production-at-scale'] = [
    ['Choosing a production host', 'E. coli: cheap, fast, high yield, but no glycosylation, endotoxin and inclusion bodies.\nYeast (Pichia, Saccharomyces): secretion, cheap, simple hypermannosylated glycans.\nInsect cells (baculovirus): complex proteins, different glycans.\nMammalian (CHO, HEK293, NS0): human-like glycosylation, used for most antibodies; slow and costly.'],
    ['Why glycosylation matters', 'It affects folding, stability, solubility, half-life (sialylation), effector function (Fc fucosylation changes ADCC) and immunogenicity, so host choice and process control matter for biologics.'],
    ['Typical antibody production process', 'Vial thaw ⇒ seed expansion ⇒ fed-batch or perfusion bioreactor (CHO, 10–20 kL, 10–20 days, titres of several g/L) ⇒ harvest by centrifugation and depth filtration ⇒ Protein A affinity capture ⇒ low-pH viral inactivation ⇒ ion exchange and hydrophobic interaction polishing ⇒ viral filtration ⇒ ultrafiltration/diafiltration ⇒ sterile fill.'],
    ['Inclusion bodies: cause and remedies', 'Too-fast expression and misfolding. Remedies: lower temperature and inducer, weaker promoter, co-express chaperones or foldases, fusion tags (MBP, SUMO, thioredoxin), periplasmic secretion, or deliberate refolding from urea or guanidine with a redox buffer.'],
    ['Plasmid stability and strain issues at scale', 'Plasmid loss without selection, metabolic burden, proteolysis (use protease-deficient strains such as BL21 lon⁻ ompT⁻), rare codons (Rosetta strains), and inducer cost (auto-induction or temperature-shift systems).'],
    ['Upstream process parameters that are controlled', 'Temperature, pH, dissolved oxygen, agitation and aeration, feed rate, induction point and inducer level, osmolality, foam, and CO_{2} removal at large scale.'],
    ['Quality control of a biologic', 'Identity and purity (SDS-PAGE, HPLC, mass spectrometry), potency (bioassay), glycan profile, aggregates (SEC), host-cell protein and DNA residuals, endotoxin (LAL test), sterility, and stability studies under ICH guidelines; GMP documentation throughout.'],
    ['Single-use vs stainless-steel systems', 'Single-use bags: no cleaning validation, fast changeover, lower capital cost, good up to about 2000 L.\nStainless steel: better for very large volume and long campaigns, lower consumable cost.']
  ];
  D['pam-clinical-food-industrial-microbiology'] = [
    ['Fermented foods and their organisms', 'Curd and yoghurt: Lactobacillus bulgaricus + Streptococcus thermophilus\nCheese: lactic acid bacteria + rennet (chymosin, now mostly recombinant)\nBread and beer: Saccharomyces cerevisiae\nIdli and dosa batter: Leuconostoc mesenteroides + yeasts\nSoy sauce and miso: Aspergillus oryzae\nVinegar: Acetobacter\nSauerkraut and kimchi: lactic acid bacteria'],
    ['Food preservation methods', 'Heat (pasteurisation 72 °C for 15 s HTST, or UHT 135 °C for seconds; sterilisation/canning), refrigeration and freezing, drying and lowering water activity, salting and sugaring, acidification, chemical preservatives (benzoate, sorbate, nitrite), modified atmosphere, irradiation, high-pressure processing.'],
    ['Food-borne pathogens and their foods', 'Salmonella (eggs, poultry), Clostridium botulinum (canned low-acid food; neurotoxin), Staphylococcus aureus (heat-stable enterotoxin in handled food), Listeria monocytogenes (grows in the cold, dairy, risk in pregnancy), E. coli O157:H7 (undercooked beef), Vibrio (seafood), Bacillus cereus (reheated rice), Campylobacter (poultry, milk).'],
    ['Microbial indicators and food standards', 'Total plate count, coliforms and faecal coliforms (E. coli) as indicators of hygiene, yeast and mould count. Water quality by MPN test and the presumptive–confirmed–completed coliform series. Processes are controlled by HACCP (critical control points) and GMP.'],
    ['Probiotics and prebiotics', 'Probiotic: live microbes that benefit the host (Lactobacillus, Bifidobacterium, Saccharomyces boulardii).\nPrebiotic: non-digestible substrates feeding good microbes (inulin, FOS, GOS).\nSynbiotic: both together.'],
    ['Clinical microbiology diagnosis', 'Specimen collection ⇒ microscopy and staining ⇒ culture on selective and differential media ⇒ biochemical tests (IMViC, catalase, coagulase, oxidase) or automated systems ⇒ serology and immunoassays ⇒ molecular tests (PCR, 16S sequencing, MALDI-TOF identification) ⇒ antibiotic sensitivity.'],
    ['Antibiotic susceptibility testing', 'Kirby–Bauer disc diffusion (zone diameter against CLSI standards), broth or agar dilution for MIC, E-test strip (MIC gradient), automated systems. Reported as sensitive, intermediate or resistant.'],
    ['Industrial enzymes and their uses', 'Amylase (starch, baking, detergent), protease (detergent, cheese, leather), lipase (detergent, dairy), cellulase (textile, biofuel, paper), pectinase (juice clarification), glucose isomerase (high-fructose syrup), lactase (lactose-free milk), rennet/chymosin (cheese), phytase (feed).'],
    ['Bioremediation and waste treatment', 'Aerobic treatment: activated sludge, trickling filter (BOD removal).\nAnaerobic: digesters making biogas, UASB reactors.\nBioremediation of pollutants: Pseudomonas for hydrocarbons, superbug of Chakrabarty for oil, phytoremediation for metals, biosorption, composting, biosparging and bioaugmentation.\nMeasures: BOD, COD, MPN.']
  ];
  D['pam-screening-for-new-products'] = [
    ['Primary vs secondary screening', 'Primary: fast, cheap, qualitative tests on many isolates (crowded plate, agar diffusion, indicator dyes).\nSecondary: fewer candidates, quantitative in shake flasks — yield, spectrum, novelty, toxicity, and whether the product is already known.'],
    ['Isolating producers from nature', 'Collect from diverse habitats ⇒ enrichment culture (selective medium and conditions) ⇒ dilution plating ⇒ pure cultures ⇒ screen. Pretreatment (heat, phenol, dry) enriches actinomycetes and spore formers.'],
    ['Classic screens for antibiotic producers', 'Crowded plate technique (zones of inhibition around colonies), agar plug or cross-streak against test organisms, and auxanography. Streptomyces from soil gave most early antibiotics.'],
    ['Modern screening approaches', 'High-throughput screening in microplates with robotics, target-based assays, reporter and whole-cell biosensor screens, metagenomic library screening of unculturable organisms, genome mining for biosynthetic gene clusters (antiSMASH), and OSMAC (one strain, many cultivation conditions) to wake silent pathways.'],
    ['Strain improvement after screening', 'Random mutagenesis (UV, NTG, EMS) with selection, protoplast fusion, recombinant DNA and metabolic engineering, directed evolution, and medium and process optimisation (one-factor-at-a-time, then Plackett–Burman and response surface designs).'],
    ['Why dereplication matters', 'Most hits rediscover known compounds; dereplication by HPLC-MS, NMR and database comparison removes them early so effort goes to genuinely new products.'],
    ['Steps from a hit to a product', 'Hit ⇒ structure elucidation ⇒ yield improvement ⇒ pilot-scale process ⇒ preclinical toxicity and efficacy ⇒ clinical trials phases I–III ⇒ regulatory approval ⇒ manufacturing and phase IV; patents and bioprospecting rules (Convention on Biological Diversity) apply.']
  ];
})(self.DECK = self.DECK || {});
