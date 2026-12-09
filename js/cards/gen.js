/* Revision flashcards: Genetics, Cellular & Molecular Biology.
   Markup: x^{2} power, C_{s} subscript, **bold**, \n new line. Add new cards at the END of a topic. */
(function (D) {
  // ---------------- Genetics & Evolution ----------------
  D['gen-mendelian-inheritance'] = [
    ['Mendel’s laws', '1 Dominance\n2 Segregation: alleles separate in gametes (monohybrid)\n3 Independent assortment: genes on different chromosomes assort independently (dihybrid)'],
    ['Monohybrid and dihybrid F2 ratios', 'Monohybrid: 3:1 phenotype, 1:2:1 genotype\nDihybrid: 9:3:3:1 phenotype; 9 genotypes'],
    ['Test cross and back cross ratios', 'Test cross (× homozygous recessive): monohybrid 1:1, dihybrid 1:1:1:1.'],
    ['Counting gametes and genotypes for n heterozygous genes', 'Gametes 2^{n}; F2 genotypes 3^{n}; F2 phenotypes (complete dominance) 2^{n}; F2 combinations 4^{n}.'],
    ['Incomplete dominance vs codominance', 'Incomplete: blended heterozygote, F2 1:2:1 (snapdragon red × white ⇒ pink).\nCodominance: both shown (ABO blood group I^{A}I^{B}, MN group).'],
    ['Probability of a given offspring', 'Multiply the chance for each gene (independent assortment). E.g. AaBbCc × AaBbCc ⇒ aabbcc = (1/4)^{3} = 1/64.'],
    ['Chi-square test', 'χ^{2} = Σ(O − E)^{2}/E; degrees of freedom = classes − 1. Reject the expected ratio if χ^{2} > table value (p < 0.05). For df 1: 3.84; df 3: 7.82.'],
    ['Pedigree clues', 'Autosomal recessive: skips generations, unaffected parents have affected child.\nAutosomal dominant: every generation.\nX-linked recessive: mostly males, through carrier mothers, no father-to-son.\nX-linked dominant: affected father ⇒ all daughters affected.']
  ];
  D['gen-gene-interaction-complementation'] = [
    ['Epistasis ratios (dihybrid F2)', 'Recessive epistasis 9:3:4\nDominant epistasis 12:3:1\nDuplicate recessive (complementary) 9:7\nDuplicate dominant 15:1\nDominant suppression (inhibitory) 13:3\nPolymeric (duplicate with additive) 9:6:1'],
    ['Complementation test', 'Cross two recessive mutants with the same phenotype. Wild-type offspring ⇒ mutations in different genes (complement). Mutant ⇒ same gene (same complementation group).'],
    ['Penetrance vs expressivity', 'Penetrance: % of individuals with the genotype who show the phenotype.\nExpressivity: degree of the phenotype among those who show it.'],
    ['Pleiotropy and lethal alleles', 'Pleiotropy: one gene, many traits. Recessive lethal in heterozygote cross gives 2:1 ratio (e.g. yellow coat in mice).'],
    ['Polygenic inheritance', 'Many genes with additive effects ⇒ continuous variation (skin colour, height). With n gene pairs, F2 has 2n + 1 phenotype classes.']
  ];
  D['gen-linkage-recombination-mapping'] = [
    ['Recombination frequency and map distance', 'RF = recombinants ÷ total × 100. 1% RF = 1 map unit = 1 cM. RF can’t exceed 50% (unlinked genes look 50%).'],
    ['Three-point test cross: finding the middle gene', 'Compare parental (most frequent) with double crossover (least frequent) classes: the gene that swaps is in the middle.'],
    ['Coefficient of coincidence and interference', 'CoC = observed double crossovers ÷ expected (RF_{1} × RF_{2} × total)\nInterference I = 1 − CoC'],
    ['Coupling vs repulsion', 'Coupling (cis): AB/ab. Repulsion (trans): Ab/aB.'],
    ['Tetrad analysis: gene–centromere distance (ordered tetrads)', 'Distance = (½ × second-division segregation asci ÷ total) × 100.'],
    ['Linkage group', 'Genes on one chromosome; number of linkage groups = haploid chromosome number (n).'],
    ['LOD score', 'Log_{10} of odds for linkage vs no linkage; LOD ≥ 3 supports linkage.']
  ];
  D['gen-extrachromosomal-inheritance'] = [
    ['Maternal inheritance', 'Mitochondrial and chloroplast genes pass through the egg (cytoplasm). Reciprocal crosses give different results. E.g. LHON, MERRF in humans.'],
    ['Classic examples of cytoplasmic inheritance', 'Mirabilis jalapa leaf variegation (Correns), petite mutants in yeast, male sterility in maize (CMS), Chlamydomonas streptomycin resistance.'],
    ['Maternal effect vs maternal inheritance', 'Maternal effect: offspring phenotype set by the mother’s nuclear genotype (snail coiling in Limnaea, bicoid in Drosophila).\nMaternal inheritance: genes are in organelles.'],
    ['Heteroplasmy', 'A cell with a mix of normal and mutant mitochondrial DNA; severity depends on the proportion.']
  ];
  D['gen-bacterial-genetics-mapping'] = [
    ['Three ways bacteria exchange DNA', 'Transformation: free DNA taken up (Griffith, Avery)\nTransduction: by phage (generalised or specialised)\nConjugation: by cell contact, F plasmid, pilus'],
    ['F⁺, Hfr, F′ cells', 'F⁺: free F plasmid; F⁺ × F⁻ ⇒ both F⁺\nHfr: F integrated in chromosome; transfers chromosome genes in order, recipient usually stays F⁻\nF′: F carrying some chromosome genes'],
    ['Interrupted mating mapping', 'Hfr transfer is time-ordered; map distance in minutes (E. coli chromosome = 100 min).'],
    ['Generalised vs specialised transduction', 'Generalised: any gene by mistaken packaging (P1, P22). Co-transduction frequency maps close genes.\nSpecialised: only genes next to the prophage site (λ: gal, bio).'],
    ['Avery, MacLeod, McCarty (1944) and Hershey–Chase (1952)', 'Avery: transforming principle is DNA (destroyed by DNase only).\nHershey–Chase: ^{32}P-DNA entered bacteria, ^{35}S-protein stayed out ⇒ DNA is genetic material.'],
    ['Fluctuation test and replica plating', 'Luria–Delbrück (1943) and Lederberg: mutations happen randomly before selection, not induced by it.']
  ];
  D['gen-horizontal-gene-transfer-transposons'] = [
    ['Types of transposable elements in bacteria', 'IS elements: only transposase gene, flanked by inverted repeats\nComposite transposons (Tn10, Tn5): gene between two IS\nComplex (Tn3): transposase + resolvase'],
    ['Cut-and-paste vs replicative transposition', 'Conservative (cut-and-paste): element moves (Tn10, Tn5).\nReplicative: element copied, cointegrate resolved by resolvase (Tn3).'],
    ['Target site duplication', 'Staggered cut at the target leaves short direct repeats on both sides of the inserted element.'],
    ['Eukaryotic transposons', 'Class I retrotransposons (copy via RNA, reverse transcriptase): LTR (Ty1, copia) and non-LTR (LINEs, SINEs like Alu).\nClass II DNA transposons: Ac/Ds in maize (McClintock), P elements in Drosophila.'],
    ['Integrons and genomic islands', 'Integrons capture gene cassettes with integrase (spread antibiotic resistance). Pathogenicity islands: large horizontally gained regions with virulence genes, different GC content.']
  ];
  D['gen-chromosomal-variation'] = [
    ['Aneuploidy terms', 'Nullisomy 2n − 2, monosomy 2n − 1, trisomy 2n + 1, tetrasomy 2n + 2, double trisomy 2n + 1 + 1.'],
    ['Human aneuploidies', 'Down: trisomy 21 (47,+21)\nEdwards: trisomy 18\nPatau: trisomy 13\nTurner: 45,X\nKlinefelter: 47,XXY'],
    ['Autopolyploid vs allopolyploid', 'Auto: extra sets of one species (triploid banana, seedless watermelon).\nAllo: sets from different species (wheat AABBDD, Triticale, Raphanobrassica). Colchicine doubles chromosomes.'],
    ['Structural changes', 'Deletion, duplication, inversion (paracentric excludes centromere, pericentric includes), translocation (reciprocal, Robertsonian).'],
    ['Philadelphia chromosome', 't(9;22) reciprocal translocation making BCR–ABL fusion; chronic myeloid leukaemia; treated by imatinib.'],
    ['Inversion loops and crossing over', 'Crossover in a paracentric inversion loop makes dicentric bridge and acentric fragment; in pericentric makes duplications/deletions. Acts as a crossover suppressor.']
  ];
  D['gen-sex-determination'] = [
    ['Sex determination systems', 'XX–XY: humans, Drosophila (male heterogametic)\nZW–ZZ: birds, butterflies (female ZW)\nXX–XO: grasshopper\nHaplodiploidy: honeybee (haploid males)\nTemperature: many reptiles'],
    ['Sex determination in humans vs Drosophila', 'Humans: Y (SRY gene, TDF) makes a male; XXY is male.\nDrosophila: X:A ratio; 1.0 female, 0.5 male; XXY is female, XO is male (sterile).'],
    ['Dosage compensation', 'Mammals: one X inactivated (Barr body, XIST RNA; Lyon hypothesis). Drosophila: male X hyperactivated (MSL complex). C. elegans: both X halved in hermaphrodites.'],
    ['Number of Barr bodies', 'Number of X chromosomes − 1. (XXY has 1, XO has 0, XXX has 2.)']
  ];
  D['gen-genetic-disorders'] = [
    ['Autosomal recessive disorders', 'Cystic fibrosis (CFTR, ΔF508), sickle-cell anaemia (HBB Glu6Val), phenylketonuria (PAH), Tay–Sachs (HEXA), albinism, thalassaemia.'],
    ['Autosomal dominant disorders', 'Huntington’s (CAG repeats), Marfan (fibrillin), achondroplasia (FGFR3), familial hypercholesterolaemia (LDL receptor), neurofibromatosis.'],
    ['X-linked recessive disorders', 'Haemophilia A (factor VIII) and B (IX), Duchenne muscular dystrophy (dystrophin), red–green colour blindness, G6PD deficiency.'],
    ['Trinucleotide repeat disorders and anticipation', 'Huntington’s (CAG), fragile X (CGG), myotonic dystrophy (CTG), Friedreich ataxia (GAA). Repeats grow over generations ⇒ earlier, worse disease (anticipation).'],
    ['Genomic imprinting disorders', 'Deletion of 15q11–13: from father ⇒ Prader–Willi; from mother ⇒ Angelman.']
  ];
  D['gen-population-genetics'] = [
    ['Hardy–Weinberg equations', 'p + q = 1\np^{2} + 2pq + q^{2} = 1 (AA, Aa, aa)'],
    ['Conditions for Hardy–Weinberg equilibrium', 'Large population, random mating, no mutation, no migration, no selection.'],
    ['Finding carrier frequency from disease frequency', 'q = √(frequency of aa); carriers 2pq ≈ 2q when q is small. E.g. 1 in 10 000 affected ⇒ q = 0.01 ⇒ carriers ≈ 1 in 50.'],
    ['X-linked allele frequencies', 'Males affected = q; females affected = q^{2}.'],
    ['Number of genotypes for n alleles of one gene', 'n(n + 1)/2; heterozygotes n(n − 1)/2.'],
    ['Inbreeding coefficient F', 'Heterozygosity drops: H = 2pq(1 − F). Homozygotes: p^{2} + Fpq.']
  ];
  D['gen-epigenetics'] = [
    ['DNA methylation in mammals', '5-methylcytosine at CpG by DNMTs (DNMT1 maintenance, DNMT3a/b de novo). Methylated promoters (CpG islands) are silenced. TET enzymes oxidise 5mC ⇒ 5hmC.'],
    ['Histone marks: active vs repressive', 'Active: H3K4me3, H3K27ac, H3K9ac, histone acetylation in general\nRepressive: H3K9me3 (HP1, heterochromatin), H3K27me3 (Polycomb, PRC2)'],
    ['Writers, readers, erasers', 'Writers: HATs, HMTs, DNMTs\nReaders: bromodomain (acetyl-lysine), chromodomain (methyl-lysine), MBD proteins\nErasers: HDACs, demethylases (LSD1, JmjC), TET'],
    ['Genomic imprinting', 'Only the maternal or paternal allele is expressed, set by methylation in the germ line. E.g. Igf2 (paternal), H19 (maternal).'],
    ['X-inactivation mechanism', 'XIST lncRNA coats the future inactive X, recruits PRC2 (H3K27me3), then DNA methylation; random in somatic cells of placental mammals.']
  ];
  D['gen-selection-evolution-drift'] = [
    ['Types of natural selection', 'Directional: shifts the mean\nStabilising: favours the mean (birth weight)\nDisruptive: favours both extremes'],
    ['Fitness and selection coefficient', 'Relative fitness w; selection coefficient s = 1 − w.'],
    ['Genetic drift', 'Random change in allele frequency, strongest in small populations. Bottleneck effect and founder effect. Fixation chance of a neutral allele = its frequency.'],
    ['Neutral theory', 'Kimura: most molecular changes are selectively neutral and fixed by drift. Neutral substitution rate = mutation rate.'],
    ['Heterozygote advantage', 'Balancing selection keeps both alleles, e.g. sickle-cell trait protects against malaria.'],
    ['dN/dS ratio', 'Non-synonymous ÷ synonymous substitution rate. > 1 positive selection, ≈ 1 neutral, < 1 purifying selection.']
  ];
  D['gen-speciation'] = [
    ['Biological species concept', 'Mayr: groups of interbreeding natural populations reproductively isolated from others.'],
    ['Modes of speciation', 'Allopatric: geographic barrier\nPeripatric: small isolated edge group\nParapatric: adjacent populations, partial contact\nSympatric: same area (polyploidy in plants, ecological niches)'],
    ['Prezygotic vs postzygotic barriers', 'Prezygotic: habitat, temporal, behavioural, mechanical, gametic isolation.\nPostzygotic: hybrid inviability, hybrid sterility (mule), hybrid breakdown.'],
    ['Adaptive radiation', 'Rapid diversification from one ancestor into many forms filling new niches (Darwin’s finches).']
  ];
  // ---------------- Cell Biology ----------------
  D['gen-eukaryotic-cell-structure'] = [
    ['Prokaryotic vs eukaryotic ribosomes', 'Prokaryotic 70S = 50S (23S + 5S rRNA) + 30S (16S rRNA).\nEukaryotic 80S = 60S (28S, 5.8S, 5S) + 40S (18S). Mitochondria and chloroplasts have 70S-like ribosomes.'],
    ['Organelles and their main jobs', 'Rough ER: secreted/membrane protein synthesis\nSmooth ER: lipids, detox, Ca²⁺ store\nGolgi: modification, sorting\nLysosome: digestion (pH ≈ 5, acid hydrolases)\nPeroxisome: β-oxidation of very long FA, H_{2}O_{2} (catalase)'],
    ['Endosymbiotic theory evidence', 'Mitochondria and chloroplasts have own circular DNA, 70S ribosomes, double membrane, divide by fission; resemble α-proteobacteria and cyanobacteria.'],
    ['Cytoskeleton filaments', 'Microfilaments (actin, 7 nm), intermediate filaments (keratin, vimentin, lamin; 10 nm), microtubules (α/β-tubulin, 25 nm, 13 protofilaments).'],
    ['Nuclear pore complex', 'Large pore (~120 MDa in vertebrates); proteins with NLS enter via importins, exit via exportins; Ran-GTP gradient gives direction.']
  ];
  D['gen-cell-cycle-growth-control'] = [
    ['Phases of the cell cycle', 'G1 ⇒ S (DNA replication) ⇒ G2 ⇒ M (mitosis + cytokinesis). G0: resting.'],
    ['Cyclin–CDK pairs', 'G1: cyclin D–CDK4/6\nG1/S: cyclin E–CDK2\nS: cyclin A–CDK2\nG2/M: cyclin B–CDK1 (MPF)'],
    ['Checkpoints', 'G1/S (restriction point, DNA damage via p53–p21)\nG2/M (DNA replicated and undamaged)\nSpindle assembly (metaphase–anaphase, all kinetochores attached; APC/C–Cdc20)'],
    ['Rb and E2F', 'Unphosphorylated Rb holds E2F. Cyclin D–CDK4/6 phosphorylates Rb ⇒ E2F released ⇒ S-phase genes on.'],
    ['p53', '"Guardian of the genome". DNA damage ⇒ p53 stabilised (MDM2 normally degrades it) ⇒ p21 (CDK inhibitor) arrest, repair, or apoptosis.'],
    ['Mitosis vs meiosis', 'Mitosis: one division, 2 identical diploid cells.\nMeiosis: two divisions, 4 haploid cells; crossing over in prophase I (pachytene); homologues separate in anaphase I, sisters in anaphase II.'],
    ['Stages of prophase I', 'Leptotene, zygotene (synapsis, synaptonemal complex), pachytene (crossing over), diplotene (chiasmata), diakinesis.'],
    ['Oncogenes vs tumour suppressors', 'Oncogene: gain-of-function, dominant (Ras, Myc, HER2).\nTumour suppressor: loss of both copies needed, recessive at cell level (Rb, p53, BRCA1/2). Knudson’s two-hit hypothesis.']
  ];
  D['gen-cell-signalling-signal-transduction'] = [
    ['Types of cell-surface receptors', 'G-protein-coupled (7 transmembrane), receptor tyrosine kinases, ion-channel-linked, enzyme-linked (cytokine receptors with JAK).'],
    ['GPCR–Gs pathway', 'Ligand ⇒ Gα_{s}-GTP ⇒ adenylyl cyclase ⇒ cAMP ⇒ PKA. Gα_{i} inhibits adenylyl cyclase. GTP hydrolysis by Gα switches it off.'],
    ['GPCR–Gq pathway', 'Gα_{q} ⇒ phospholipase C-β ⇒ PIP_{2} ⇒ IP_{3} (Ca²⁺ release from ER) + DAG (activates PKC).'],
    ['Receptor tyrosine kinase ⇒ MAPK', 'Ligand ⇒ dimerisation and autophosphorylation ⇒ Grb2 (SH2) ⇒ SOS (GEF) ⇒ Ras-GTP ⇒ Raf ⇒ MEK ⇒ ERK ⇒ transcription.'],
    ['PI3K–Akt pathway', 'RTK ⇒ PI3K ⇒ PIP_{3} ⇒ Akt (PKB) ⇒ survival, growth (mTOR). PTEN reverses PIP_{3}.'],
    ['JAK–STAT pathway', 'Cytokine receptor ⇒ JAK phosphorylates receptor ⇒ STAT binds (SH2), phosphorylated, dimerises ⇒ nucleus.'],
    ['Second messengers', 'cAMP, cGMP, IP_{3}, DAG, Ca²⁺, NO.'],
    ['Signal switch proteins: GEF, GAP, GDI', 'GEF swaps GDP for GTP (on). GAP speeds GTP hydrolysis (off). Ras mutants stuck GTP-bound cause cancer.']
  ];
  D['gen-post-translational-modifications'] = [
    ['Common PTMs and residues', 'Phosphorylation: Ser, Thr, Tyr (His in bacteria)\nN-glycosylation: Asn in Asn-X-Ser/Thr (X ≠ Pro), starts in ER\nO-glycosylation: Ser/Thr, in Golgi\nAcetylation, methylation: Lys (Arg for methylation)\nUbiquitination: Lys'],
    ['Ubiquitin–proteasome pathway', 'E1 activates (ATP) ⇒ E2 conjugates ⇒ E3 ligase picks the target. K48-linked polyubiquitin ⇒ 26S proteasome. K63 ⇒ signalling, DNA repair.'],
    ['Lipid modifications', 'N-myristoylation (Gly), palmitoylation (Cys, reversible), prenylation (farnesyl/geranylgeranyl on CAAX Cys, e.g. Ras), GPI anchor.'],
    ['Disulfide bonds and proline isomerisation', 'Disulfides form in the ER (protein disulfide isomerase). Peptidyl-prolyl isomerases speed cis–trans prolyl changes.'],
    ['SUMOylation', 'Small ubiquitin-like modifier on Lys; changes localisation and activity, not usually degradation.'],
    ['Proteolytic processing examples', 'Signal peptide removal, proinsulin ⇒ insulin (C-peptide removed), zymogen activation.']
  ];
  D['gen-protein-trafficking'] = [
    ['Targeting signals', 'ER: N-terminal hydrophobic signal peptide (SRP)\nER retention: KDEL (C-terminal)\nNucleus: NLS (Lys/Arg rich, e.g. PKKKRKV)\nMitochondria: N-terminal amphipathic helix\nPeroxisome: SKL (PTS1)\nLysosome: mannose-6-phosphate'],
    ['Co-translational ER import', 'Signal peptide ⇒ SRP binds, pauses translation ⇒ SRP receptor ⇒ Sec61 translocon ⇒ signal peptidase cleaves.'],
    ['Vesicle coats', 'COPII: ER ⇒ Golgi\nCOPI: Golgi ⇒ ER and between Golgi stacks\nClathrin: plasma membrane and trans-Golgi (with adaptors, dynamin pinches)'],
    ['Vesicle fusion', 'v-SNARE pairs with t-SNARE; Rab GTPases give identity; NSF and SNAP pull SNAREs apart after fusion.'],
    ['I-cell disease', 'No mannose-6-phosphate tag (GlcNAc phosphotransferase defect) ⇒ lysosomal enzymes secreted ⇒ inclusion bodies.']
  ];
  D['gen-cell-death-autophagy'] = [
    ['Apoptosis vs necrosis', 'Apoptosis: programmed, cell shrinks, blebs, DNA ladder, apoptotic bodies, no inflammation.\nNecrosis: injury, swelling, membrane bursts, inflammation.'],
    ['Intrinsic apoptosis pathway', 'Stress ⇒ Bax/Bak open mitochondria ⇒ cytochrome c out ⇒ apoptosome (Apaf-1) ⇒ caspase-9 ⇒ caspase-3/7. Bcl-2 and Bcl-xL block it.'],
    ['Extrinsic apoptosis pathway', 'Fas ligand or TNF binds death receptor ⇒ FADD (DISC) ⇒ caspase-8 ⇒ caspase-3.'],
    ['Eat-me signal', 'Phosphatidylserine flips to the outer leaflet; detected by annexin V staining.'],
    ['Autophagy', 'Self-eating of cytoplasm via a double-membrane autophagosome that fuses with lysosome. Atg genes; LC3 marker; switched on by mTOR inhibition (starvation, rapamycin).'],
    ['Other death types', 'Necroptosis (RIPK1/RIPK3/MLKL), pyroptosis (caspase-1, gasdermin D, inflammatory), ferroptosis (iron, lipid peroxidation).']
  ];
  D['gen-extracellular-matrix'] = [
    ['Main ECM components', 'Collagen (strength), elastin, fibronectin and laminin (adhesion), proteoglycans and glycosaminoglycans (hydrated gel).'],
    ['Collagen structure', 'Triple helix; repeat Gly-X-Y (X often Pro, Y often hydroxyproline). Hydroxylation needs vitamin C (lack ⇒ scurvy). Type I most abundant; type IV in basement membrane.'],
    ['Integrins', 'αβ heterodimer receptors linking ECM (RGD motif of fibronectin) to the actin cytoskeleton; focal adhesions; bidirectional signalling.'],
    ['Cell junctions', 'Tight (claudins, occludin; seal), adherens (cadherins + actin), desmosomes (cadherins + intermediate filaments), gap junctions (connexins; small molecules pass), hemidesmosomes (integrins to basal lamina).'],
    ['Matrix metalloproteinases', 'Zn-dependent enzymes that remodel ECM; needed in wound healing and metastasis; blocked by TIMPs.']
  ];
  // ---------------- Molecular Biology ----------------
  D['gen-gene-chromosome-structure'] = [
    ['Nucleosome', '~147 bp DNA wound 1.65 turns around a histone octamer (2 each of H2A, H2B, H3, H4); H1 linker histone. 10 nm "beads on a string" ⇒ 30 nm fibre.'],
    ['Euchromatin vs heterochromatin', 'Euchromatin: open, active. Heterochromatin: condensed, inactive; constitutive (centromeres, telomeres) or facultative (inactive X).'],
    ['Parts of a eukaryotic chromosome', 'Centromere (kinetochore), telomeres (TTAGGG repeats in humans, made by telomerase), origins of replication.'],
    ['C-value paradox', 'Genome size doesn’t match organism complexity, because of non-coding and repetitive DNA.'],
    ['Eukaryotic gene parts', 'Promoter, enhancers, 5′ UTR, exons and introns, 3′ UTR with polyA signal (AAUAAA).'],
    ['Repetitive DNA', 'Satellite DNA (centromeres), minisatellites (VNTRs, 10–60 bp units), microsatellites (STRs, 1–6 bp), LINEs and SINEs (Alu ≈ 10% of human genome).'],
    ['Human genome numbers', '≈ 3.1 × 10^{9} bp, ≈ 20 000 protein-coding genes, < 2% coding.']
  ];
  D['gen-mutations-mutagenesis'] = [
    ['Point mutation types', 'Transition: purine ↔ purine or pyrimidine ↔ pyrimidine\nTransversion: purine ↔ pyrimidine\nEffects: silent, missense, nonsense (stop), frameshift (insertion/deletion not in 3s)'],
    ['Mutagens and their action', 'Base analogues: 5-bromouracil (transition), 2-aminopurine\nAlkylating: EMS, MMS, nitrosoguanidine (G ⇒ A transitions)\nNitrous acid: deaminates C ⇒ U, A ⇒ hypoxanthine\nIntercalators: acridine orange, EtBr (frameshift)\nUV: thymine dimers\nHydroxylamine: C ⇒ T only'],
    ['Ames test', 'Uses His⁻ Salmonella auxotrophs; counts reversion to His⁺ with the chemical (plus rat liver S9 extract for activation). More revertants ⇒ mutagen ⇒ likely carcinogen.'],
    ['Suppressor mutations', 'Second mutation restores function: intragenic (same gene, e.g. frameshift fix) or intergenic (e.g. suppressor tRNA reading a stop codon).'],
    ['Spontaneous mutation sources', 'Tautomeric shifts, depurination, deamination (5-mC ⇒ T, CpG hotspots), replication slippage.']
  ];
  D['gen-regulation-of-gene-expression'] = [
    ['Levels of eukaryotic gene regulation', 'Chromatin ⇒ transcription ⇒ RNA processing ⇒ RNA export ⇒ mRNA stability ⇒ translation ⇒ protein modification and degradation.'],
    ['cis vs trans elements', 'cis: DNA sequences on the same molecule (promoter, enhancer, silencer, operator).\ntrans: diffusible factors (transcription factors, repressors).'],
    ['Enhancers', 'Work at a distance, either orientation, upstream, downstream or in introns; bring activators to the promoter by DNA looping (Mediator).'],
    ['DNA-binding motifs', 'Helix-turn-helix, homeodomain, zinc finger, leucine zipper (bZIP), helix-loop-helix (bHLH).'],
    ['Galactose (GAL) regulation in yeast', 'Gal4 activator binds UAS; Gal80 blocks it; galactose ⇒ Gal3 binds Gal80 ⇒ Gal4 active. Glucose represses.'],
    ['Riboswitches', 'mRNA regions (usually 5′ UTR) that bind small metabolites and change structure to switch transcription or translation (common in bacteria).']
  ];
  D['gen-dna-replication'] = [
    ['Meselson–Stahl experiment', '^{15}N ⇒ ^{14}N, CsCl density gradient. Generation 1: all hybrid; generation 2: half hybrid, half light ⇒ semi-conservative replication.'],
    ['E. coli DNA polymerases', 'Pol III: main replicase (α polymerase, ε 3′⇒5′ proofreading, β clamp)\nPol I: removes RNA primers (5′⇒3′ exonuclease), fills gaps (Klenow fragment lacks 5′⇒3′ exo)\nPol II, IV, V: repair, translesion'],
    ['Replication fork proteins', 'Helicase (DnaB) unwinds, SSB holds single strands, primase (DnaG) makes RNA primer, gyrase (topo II) relieves supercoils, ligase seals nicks (NAD⁺ in E. coli, ATP in eukaryotes).'],
    ['Leading vs lagging strand', 'Both made 5′⇒3′. Leading: continuous. Lagging: Okazaki fragments (1–2 kb in bacteria, 100–200 nt in eukaryotes).'],
    ['Origin of replication', 'E. coli oriC (DnaA binds 9-mers, AT-rich 13-mers melt); terminates at Ter sites with Tus. Eukaryotes: many origins, ORC, MCM helicase licensed in G1.'],
    ['Eukaryotic polymerases', 'Pol α (primase + short DNA), Pol ε (leading), Pol δ (lagging); PCNA is the clamp; RNase H and FEN1 remove primers.'],
    ['Telomerase', 'Reverse transcriptase with its own RNA template; adds repeats to 3′ ends of chromosomes. Active in germ cells, stem cells and most cancers.'],
    ['Replication time for E. coli', 'Fork speed ≈ 1000 nt/s; 4.6 Mb genome, two forks ⇒ about 40 min.']
  ];
  D['gen-transcription-splicing'] = [
    ['E. coli RNA polymerase', 'Core α_{2}ββ′ω + σ factor (holoenzyme). σ^{70} reads −10 (TATAAT, Pribnow box) and −35 (TTGACA). Rifampicin blocks β.'],
    ['Rho-dependent vs independent termination', 'Intrinsic: GC-rich hairpin followed by U-stretch.\nRho-dependent: Rho helicase (ATP) binds rut site and pulls RNA off.'],
    ['Eukaryotic RNA polymerases', 'Pol I: 28S, 18S, 5.8S rRNA\nPol II: mRNA, most snRNA, miRNA\nPol III: tRNA, 5S rRNA, U6 snRNA\nα-amanitin: Pol II very sensitive, Pol III moderately, Pol I resistant'],
    ['Pol II promoter and general factors', 'TATA box (−25 to −30) bound by TFIID (TBP). TFIIH: helicase and phosphorylates the CTD at Ser5 to start elongation.'],
    ['mRNA processing', '5′ cap (7-methylguanosine, 5′–5′ triphosphate), splicing, 3′ cleavage at AAUAAA and polyadenylation (~200 A).'],
    ['Spliceosome and splicing signals', 'snRNPs U1 (5′ site), U2 (branch point A), U4/U6, U5. Intron GU…A…AG. Two transesterifications, lariat intermediate.'],
    ['Types of introns', 'Spliceosomal (nuclear pre-mRNA), group I self-splicing (uses external G, Tetrahymena rRNA), group II self-splicing (lariat), tRNA introns (enzymatic).'],
    ['Alternative splicing and RNA editing', 'One gene ⇒ many proteins (e.g. Drosophila Dscam). Editing: apoB-100 vs apoB-48 (C ⇒ U), ADAR (A ⇒ I).']
  ];
  D['gen-translation'] = [
    ['Genetic code features', '64 codons, 61 sense. Triplet, non-overlapping, degenerate, nearly universal, comma-less. Start AUG (Met; fMet in bacteria). Stops UAA, UAG, UGA.'],
    ['Wobble hypothesis', 'Crick: 3rd codon base pairs loosely with the 1st anticodon base. G pairs with U or C; inosine pairs with U, C, A.'],
    ['Aminoacyl-tRNA synthetase', 'Attaches the amino acid to the tRNA 3′ CCA end using ATP (two high-energy bonds). Proofreads. 20 types.'],
    ['Initiation: prokaryote vs eukaryote', 'Prokaryote: Shine–Dalgarno (AGGAGG) pairs with 16S rRNA; IF1, IF2 (GTP), IF3; fMet-tRNA.\nEukaryote: cap-binding eIF4E, scanning for the first AUG in Kozak context; Met-tRNA_{i}.'],
    ['Ribosome sites and elongation', 'A (aminoacyl), P (peptidyl), E (exit). EF-Tu brings aa-tRNA (GTP), peptidyl transferase (23S rRNA, ribozyme) forms the bond, EF-G translocates (GTP).'],
    ['Energy cost per peptide bond', '4 high-energy bonds: 2 for charging the tRNA, 1 GTP (EF-Tu), 1 GTP (EF-G).'],
    ['Termination', 'Release factors at stop codons: RF1 (UAA, UAG), RF2 (UAA, UGA), RF3 (GTP). Eukaryote: eRF1 reads all three.'],
    ['Translation inhibitors', 'Puromycin: aa-tRNA mimic, early release (both)\nCycloheximide: eukaryotic 60S\nDiphtheria toxin: eEF2\nStreptomycin, tetracycline, chloramphenicol, erythromycin: bacterial']
  ];
  D['gen-non-coding-rna-mirna-rnai'] = [
    ['miRNA biogenesis', 'Pol II pri-miRNA ⇒ Drosha–DGCR8 (nucleus) ⇒ pre-miRNA hairpin ⇒ Exportin-5 ⇒ Dicer (cytoplasm) ⇒ ~22-nt duplex ⇒ guide strand loaded on Argonaute (RISC).'],
    ['miRNA vs siRNA', 'miRNA: from own hairpins, imperfect pairing with 3′ UTR (seed 2–8), represses translation and destabilises mRNA, many targets.\nsiRNA: from long dsRNA, perfect pairing, cleaves the target (Ago2 slicer).'],
    ['RNAi discovery', 'Fire and Mello (1998), dsRNA in C. elegans silences genes; Nobel 2006.'],
    ['piRNA', '24–31-nt RNAs with PIWI proteins in germ cells; silence transposons; Dicer-independent.'],
    ['Long non-coding RNAs', '> 200 nt, not translated. Examples: XIST (X-inactivation), HOTAIR (chromatin regulation), MALAT1.'],
    ['Other non-coding RNAs', 'snRNA (splicing), snoRNA (rRNA modification: 2′-O-methylation, pseudouridine), tmRNA (rescues stalled bacterial ribosomes), RNase P (ribozyme).']
  ];
  D['gen-dna-damage-repair'] = [
    ['Direct reversal repair', 'Photolyase splits UV thymine dimers using light (not in placental mammals).\nO^{6}-methylguanine methyltransferase (MGMT, Ada) takes the methyl group (suicide enzyme).'],
    ['Base excision repair (BER)', 'DNA glycosylase removes the damaged base (uracil, 8-oxoG) ⇒ AP endonuclease ⇒ polymerase (Pol β) fills ⇒ ligase.'],
    ['Nucleotide excision repair (NER)', 'Bulky lesions (thymine dimers). E. coli UvrA, B, C cut ~12–13 nt out; humans cut ~24–32 nt (XP proteins). Defect: xeroderma pigmentosum.'],
    ['Mismatch repair (MMR)', 'E. coli MutS (finds mismatch), MutL, MutH (nicks unmethylated new strand at GATC; Dam methylation marks old strand). Human defect: Lynch syndrome (HNPCC).'],
    ['Double-strand break repair', 'Homologous recombination (accurate; S/G2; RecA in bacteria, Rad51 and BRCA1/2 in humans).\nNon-homologous end joining (error-prone; Ku70/80, DNA-PKcs, ligase IV).'],
    ['SOS response', 'Damage ⇒ RecA-ssDNA filament ⇒ LexA repressor self-cleaves ⇒ repair genes on, including error-prone Pol V (UmuD′_{2}C).']
  ];
})(self.DECK = self.DECK || {});
