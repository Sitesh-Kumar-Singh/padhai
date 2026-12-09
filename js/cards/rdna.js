/* Revision flashcards: Recombinant DNA Technology & Tools (rDNA, molecular, analytical,
   computational tools).
   Markup: x^{2} power, C_{s} subscript, **bold**, \n new line. Add new cards at the END of a topic. */
(function (D) {
  // ---------------- Recombinant DNA Technology ----------------
  D['rdna-restriction-modification-enzymes'] = [
    ['Restriction enzyme types', 'Type I: cuts far from the site, recognition + methylation + cutting in one enzyme\nType II: cuts within or near a palindromic site, needs Mg²⁺ only — used in cloning\nType III: cuts 24–26 bp away\nType IV: cuts methylated DNA'],
    ['Sticky vs blunt ends', 'Sticky: staggered cut, single-stranded overhang (EcoRI G^AATTC 5′ overhang; KpnI 3′ overhang) — easy to ligate.\nBlunt: straight cut (SmaI CCC^GGG) — ligates any blunt end, less efficient.'],
    ['Number of fragments from a cut', 'Linear DNA with n sites ⇒ n + 1 fragments. Circular DNA with n sites ⇒ n fragments.'],
    ['Expected fragment size for a 6-base site', 'Average distance between sites = 4^{6} = 4096 bp (for random, equal-base DNA). 4-base site ⇒ 256 bp.'],
    ['Isoschizomers, neoschizomers, isocaudomers', 'Isoschizomers: same site, same cut.\nNeoschizomers: same site, different cut position (SmaI vs XmaI).\nIsocaudomers: different sites, same overhang (BamHI and BglII) — can be ligated together.'],
    ['DNA ligase', 'Joins 3′-OH to 5′-phosphate. T4 DNA ligase (ATP) joins blunt and sticky ends; E. coli ligase (NAD⁺) needs nicks/sticky ends.'],
    ['Other enzymes used in cloning', 'Alkaline phosphatase (removes 5′ P, stops self-ligation), polynucleotide kinase (adds 5′ P), terminal transferase (homopolymer tails), Klenow and T4 polymerase (fill in / blunt), S1 and mung bean nuclease (ssDNA), exonuclease III.'],
    ['Host restriction and methylation', 'Methylase protects the host’s own DNA at the same site (restriction–modification system). Dam and Dcm methylation in E. coli can block some enzymes; use dam⁻/dcm⁻ strains.']
  ];
  D['rdna-cloning-vectors-plasmid-phage-cosmid-bac'] = [
    ['Features a cloning vector needs', 'Origin of replication, selectable marker, multiple cloning site (MCS), small size, high copy number, screening method (lacZ′), unique sites.'],
    ['Insert capacity of vectors', 'Plasmid: up to ~10 kb\nPhage λ (replacement): 9–23 kb\nCosmid: 35–45 kb\nBAC (F plasmid based): 100–300 kb\nYAC: 200–2000 kb\nPAC: 100–300 kb'],
    ['pBR322 and pUC vectors', 'pBR322: amp^{R} and tet^{R}, insertional inactivation (first widely used).\npUC18/19: amp^{R}, lacZ′ for blue–white screening, high copy, MCS; pUC19 MCS is reversed from pUC18.'],
    ['Blue–white screening', 'Insert disrupts lacZ′ ⇒ no β-galactosidase ⇒ white colony on X-gal + IPTG. No insert ⇒ blue.'],
    ['Cosmid and phagemid', 'Cosmid: plasmid with λ cos sites, packaged into phage particles, replicates as a plasmid.\nPhagemid: plasmid with M13 origin, can be packaged as ssDNA (e.g. pBluescript).'],
    ['Ti plasmid and shuttle vectors', 'Ti plasmid (Agrobacterium) for plant transformation. Shuttle vector: two origins and markers so it replicates in two hosts (E. coli and yeast, e.g. YEp).'],
    ['Yeast vectors', 'YIp (integrating), YEp (episomal, 2-micron origin), YRp (ARS), YCp (ARS + CEN, stable low copy), YAC (ARS, CEN, two telomeres).'],
    ['Animal and gene-therapy vectors', 'SV40, retrovirus (integrates, dividing cells), lentivirus (non-dividing too), adenovirus (no integration, high titre), AAV (small, safe, long expression), baculovirus (insect cells).']
  ];
  D['rdna-expression-vectors'] = [
    ['Features of an expression vector', 'Strong regulated promoter, ribosome binding site (Shine–Dalgarno) or Kozak, start codon in frame, terminator, fusion tag, protease site, selection marker.'],
    ['Common E. coli expression promoters', 'lac and lacUV5, trp, tac/trc (hybrid, strong, IPTG-induced), T7 (needs T7 RNA polymerase; BL21(DE3)), araBAD (arabinose), pL of λ (temperature-induced).'],
    ['Why inclusion bodies form and how to fix it', 'Too fast expression, wrong folding. Fixes: lower temperature, weaker promoter or less inducer, co-express chaperones, fusion tags (MBP, SUMO), secretion to periplasm, refolding from urea/guanidine.'],
    ['Affinity tags and cleavage', 'His6 (Ni-NTA), GST, MBP, FLAG, Strep. Remove with TEV protease, thrombin, enterokinase, or SUMO protease.'],
    ['Eukaryotic expression hosts', 'Yeast (Pichia pastoris AOX1 promoter, methanol induced; Saccharomyces), insect cells (baculovirus), mammalian CHO/HEK293 (proper glycosylation), plants, transgenic animals.'],
    ['Codon optimisation and rare codons', 'Match codon usage of the host; use Rosetta-type strains supplying rare tRNAs (argU, ileY, leuW).']
  ];
  D['rdna-cdna-genomic-libraries'] = [
    ['Genomic vs cDNA library', 'Genomic: all DNA including introns and regulatory regions; made by partial digestion.\ncDNA: only expressed mRNA of that tissue, no introns; needed for expression in bacteria.'],
    ['How a cDNA library is made', 'mRNA (oligo-dT purification) ⇒ reverse transcriptase with oligo-dT primer ⇒ RNase H / second-strand synthesis ⇒ blunt ⇒ linkers/adapters ⇒ ligate into vector.'],
    ['Clarke–Carbon formula (library size)', 'N = ln(1 − P) / ln(1 − f)\nN clones needed, P probability of having a gene, f insert size ÷ genome size.'],
    ['Screening libraries', 'Colony/plaque hybridisation with labelled probe, antibody screening (expression library), PCR screening, functional complementation.'],
    ['Subtractive and normalised libraries', 'Subtractive: remove common transcripts to enrich differentially expressed ones. Normalised: equalise abundance to find rare transcripts.']
  ];
  D['rdna-gene-isolation-cloning'] = [
    ['Steps of gene cloning', 'Isolate insert ⇒ cut vector and insert ⇒ ligate ⇒ transform host ⇒ select ⇒ screen ⇒ confirm (PCR, restriction digest, sequencing).'],
    ['Ways to make bacteria take up DNA', 'Chemical: CaCl_{2} + heat shock (competent cells). Electroporation (higher efficiency). Conjugation. For yeast: LiAc/PEG; for animal cells: lipofection, calcium phosphate, electroporation.'],
    ['Transformation efficiency', 'Transformants per µg DNA (10^{6}–10^{9} for good competent cells).'],
    ['TA cloning and blunt cloning', 'Taq polymerase leaves 3′-A overhangs; vector with 3′-T overhang ligates PCR products directly. Blunt cloning uses proofreading polymerase products.'],
    ['Restriction-free cloning methods', 'Gibson assembly (exonuclease + polymerase + ligase, overlapping ends), Gateway (λ att recombination), In-Fusion, SLIC, ligation-independent cloning.']
  ];
  D['rdna-recombinant-protein-strategies'] = [
    ['Choosing a host for a recombinant protein', 'E. coli: cheap, fast, no glycosylation, inclusion bodies.\nYeast: secretion, simple glycosylation (hypermannosylation).\nInsect: complex proteins, different glycans.\nMammalian: human-like glycosylation, costly, slow.'],
    ['Secretion signals', 'E. coli periplasm: pelB, malE, ompA signal peptides. Yeast: α-factor signal. Secretion eases purification and disulfide formation.'],
    ['First recombinant products', 'Humulin (human insulin, 1982, first approved recombinant drug), human growth hormone, hepatitis B vaccine, tPA, EPO.'],
    ['Fusion partners to raise solubility', 'MBP, GST, SUMO, thioredoxin, NusA. Removed by specific proteases afterwards.'],
    ['Biosimilars vs generics', 'Biosimilar: highly similar version of an approved biologic; needs comparability and clinical studies because the product is not identical.']
  ];
  D['rdna-transposon-recombination-cloning-gene-ta'] = [
    ['Site-specific recombination systems', 'Cre–loxP (P1 phage), FLP–FRT (yeast), λ Int–att (Gateway), ΦC31 integrase. Recombine between short specific sites, no homology needed.'],
    ['How loxP orientation decides the outcome', 'Same orientation ⇒ excision/deletion. Opposite orientation ⇒ inversion. On separate molecules ⇒ integration/translocation.'],
    ['Gateway cloning', 'BP reaction (attB × attP ⇒ entry clone) and LR reaction (attL × attR ⇒ expression clone), using λ integrase/excisionase; ccdB counter-selection.'],
    ['Transposon mutagenesis', 'Random insertion (Tn5, mariner, P element, Ac/Ds, T-DNA) to knock out and tag genes; gene identified by sequencing the insertion flank. Used for saturation mutagenesis and gene trapping.'],
    ['Gene targeting vs gene trapping', 'Targeting: homologous recombination at a chosen locus.\nTrapping: random insertion of a reporter that is expressed only when it lands in a gene.']
  ];
  // ---------------- Molecular Tools ----------------
  D['rdna-pcr'] = [
    ['PCR steps and temperatures', 'Denature 94–95 °C ⇒ anneal 50–65 °C ⇒ extend 72 °C. 25–40 cycles. Invented by Kary Mullis (1983), Nobel 1993.'],
    ['Amplification formula', 'Copies = N_{0} × 2^{n} (n cycles, ideal). 20 cycles ≈ 10^{6}-fold.'],
    ['Primer design rules', '18–25 nt, GC 40–60%, T_{m} within 5 °C of each other, avoid secondary structure and 3′ complementarity, G/C at the 3′ end, no long runs.'],
    ['Primer melting temperature estimate', 'T_{m} ≈ 4(G + C) + 2(A + T) °C (Wallace rule, short primers). Annealing ≈ T_{m} − 5 °C.'],
    ['Taq vs proofreading polymerases', 'Taq: no 3′⇒5′ exonuclease, error ≈ 10^{−4}–10^{−5} per base, leaves A overhang.\nPfu/Phusion: proofreading, high fidelity, blunt ends.'],
    ['PCR variants', 'RT-PCR (from RNA), qPCR (real-time quantitation), nested (two primer pairs, specificity), multiplex (many targets), inverse (unknown flanks), touchdown/gradient, hot-start, digital PCR, LAMP (isothermal), allele-specific, colony PCR.'],
    ['qPCR chemistry and C_{t}', 'SYBR Green (any dsDNA, needs melt curve) or TaqMan probe (specific, FRET). Lower C_{t} = more template; 2^{−ΔΔCt} for relative quantitation; efficiency from standard curve slope (−3.32 = 100%).'],
    ['Common PCR troubles', 'No product: bad primers, inhibitors, too-high annealing temperature.\nSmears/extra bands: too-low annealing, too many cycles, contamination.\nPrimer dimers: 3′ complementarity. Use no-template control.']
  ];
  D['rdna-dna-rna-labelling'] = [
    ['Radioactive labels', '^{32}P (high energy, DNA probes), ^{35}S (protein, sequencing), ^{3}H (long exposure, in-situ), ^{125}I. Detected by autoradiography or scintillation counting.'],
    ['Non-radioactive labels', 'Biotin (streptavidin), digoxigenin (anti-DIG antibody), fluorophores (FITC, Cy3, Cy5), enzymes (AP, HRP with chemiluminescent substrate).'],
    ['Methods of labelling DNA', 'Nick translation (DNase I + Pol I), random priming (Klenow, hexamers; best specific activity), end labelling (polynucleotide kinase for 5′, terminal transferase for 3′), PCR labelling, in-vitro transcription (riboprobe).'],
    ['Specific activity', 'Radioactivity per amount of nucleic acid (e.g. cpm per µg); higher means a more sensitive probe.']
  ];
  D['rdna-sanger-next-gen-sequencing'] = [
    ['Sanger (dideoxy) sequencing', 'DNA polymerase + primer + ddNTPs that stop extension (no 3′-OH). Fragments separated by size; capillary electrophoresis with four fluorescent ddNTPs. Read length ~500–1000 bp.'],
    ['Maxam–Gilbert sequencing', 'Chemical cleavage at specific bases of end-labelled DNA; now obsolete.'],
    ['Illumina sequencing (short read)', 'Bridge amplification on a flow cell, reversible dye terminators, sequencing by synthesis, paired-end reads 100–300 bp; very high throughput, low error (~0.1%).'],
    ['Other NGS platforms', 'Ion Torrent (pH change from H⁺ release), 454 pyrosequencing (light from luciferase; homopolymer errors), SOLiD (ligation), PacBio SMRT (long reads, HiFi), Oxford Nanopore (current change, very long reads, portable).'],
    ['Coverage and read depth', 'Coverage = (read length × number of reads) ÷ genome size. Whole genome usually 30×; exome and variant calling need more.'],
    ['Genome assembly terms', 'de novo vs reference-guided. Contigs ⇒ scaffolds. N50: contig length at which half the assembly is in contigs of that size or longer.'],
    ['Sequencing applications', 'WGS, exome, RNA-seq, ChIP-seq, ATAC-seq, bisulfite sequencing (methylation), metagenomics, single-cell sequencing.']
  ];
  D['rdna-southern-northern-blotting'] = [
    ['Southern, northern, western, eastern/south-western', 'Southern: DNA (Ed Southern, 1975)\nNorthern: RNA\nWestern: protein (antibody)\nSouth-western: DNA–protein interaction'],
    ['Steps of Southern blotting', 'Digest DNA ⇒ agarose electrophoresis ⇒ denature (alkali) ⇒ transfer to nitrocellulose/nylon ⇒ fix (UV/bake) ⇒ hybridise labelled probe ⇒ wash ⇒ detect.'],
    ['Stringency of hybridisation', 'Higher temperature, lower salt and added formamide ⇒ higher stringency ⇒ only closely matched sequences stay bound.'],
    ['Northern blot specifics', 'RNA is run denatured (formaldehyde/glyoxal) to stop secondary structure; everything must be RNase-free. Gives transcript size and abundance.'],
    ['Uses of Southern blotting', 'Copy number, gene rearrangement, RFLP, transgene integration check, DNA fingerprinting (older method).']
  ];
  D['rdna-in-situ-hybridisation'] = [
    ['In-situ hybridisation', 'Labelled probe hybridised to DNA or RNA inside fixed cells or tissue, so location is kept.'],
    ['FISH', 'Fluorescent in-situ hybridisation: maps genes on chromosomes, detects aneuploidy, translocations, gene amplification (HER2). Multicolour FISH and chromosome painting; spectral karyotyping (SKY).'],
    ['Whole-mount and RNA in-situ', 'Shows where a gene is expressed in an embryo or tissue (developmental biology).'],
    ['CGH / array CGH', 'Comparative genomic hybridisation: compares test and reference genomes to find copy-number changes.']
  ];
  D['rdna-dna-fingerprinting-rapd-rflp'] = [
    ['DNA fingerprinting', 'Alec Jeffreys (1984) using VNTRs/minisatellites with Southern blotting; now STR (microsatellite) typing by multiplex PCR + capillary electrophoresis. Used in forensics, paternity, identity.'],
    ['RFLP', 'Restriction fragment length polymorphism: mutation changes a restriction site ⇒ different fragment sizes. Codominant, reproducible, but laborious and needs much DNA.'],
    ['RAPD', 'Random amplified polymorphic DNA: single short (10-nt) arbitrary primer, low annealing temperature; dominant markers, quick and cheap, but poorly reproducible.'],
    ['AFLP', 'Amplified fragment length polymorphism: restriction digest + adapters + selective PCR. Many loci, high reproducibility, dominant markers; no prior sequence needed.'],
    ['SSR and SNP markers', 'SSR (microsatellite): codominant, multiallelic, very informative.\nSNP: single base change, most abundant marker, used in GWAS and chips.'],
    ['Dominant vs codominant marker', 'Codominant (RFLP, SSR): heterozygotes distinguishable.\nDominant (RAPD, AFLP): presence/absence only.']
  ];
  D['rdna-site-directed-mutagenesis'] = [
    ['Site-directed mutagenesis by PCR', 'Primers carrying the mutation amplify the whole plasmid; template destroyed by DpnI (cuts methylated DNA) ⇒ transform (QuikChange method).'],
    ['Kunkel method', 'Uracil-containing ssDNA template from a dut⁻ ung⁻ host; mutagenic primer extended; non-mutant uracil strand destroyed in a ung⁺ host.'],
    ['Cassette and deletion mutagenesis', 'Cassette: replace a region between two restriction sites with a synthetic duplex.\nDeletion: remove codons/segments; alanine scanning replaces residues one by one to find key residues.'],
    ['Random vs directed evolution', 'Error-prone PCR, DNA shuffling, StEP, chemical mutagenesis + screening (directed evolution). Arnold: Nobel 2018.'],
    ['CRISPR-based editing vs SDM', 'SDM works on cloned DNA in vitro; CRISPR edits the genome in the cell at its native locus.']
  ];
  D['rdna-crispr-cas'] = [
    ['CRISPR-Cas9 components', 'Cas9 nuclease + guide RNA (crRNA + tracrRNA, fused as sgRNA, ~20-nt spacer). Needs a PAM (5′-NGG-3′ for SpCas9) right after the target. Cuts blunt, 3 bp upstream of PAM.'],
    ['Natural CRISPR immunity stages', 'Adaptation (spacer acquisition by Cas1–Cas2), expression (crRNA processing), interference (target cleavage).'],
    ['Repair after a Cas9 cut', 'NHEJ ⇒ indels ⇒ knockout (most common).\nHDR with a donor template ⇒ precise knock-in (needs S/G2 phase, less efficient).'],
    ['Cas9 variants and other effectors', 'dCas9 (dead, for CRISPRi/CRISPRa and imaging), nickase Cas9n (paired nicks), base editors (cytosine and adenine deaminase fusions), prime editing (Cas9n + reverse transcriptase), Cas12a/Cpf1 (TTTV PAM, staggered cut), Cas13 (RNA targeting).'],
    ['CRISPR vs ZFN vs TALEN', 'ZFN and TALEN: protein–DNA recognition, need protein engineering, work as dimers with FokI nuclease.\nCRISPR: RNA-guided, easy to retarget, multiplexable.'],
    ['Off-target effects and how to reduce them', 'Guides with mismatches can be cut. Reduce with careful guide design, high-fidelity Cas9 variants, paired nickases, ribonucleoprotein delivery, shorter exposure.'],
    ['Who won the Nobel for CRISPR', 'Doudna and Charpentier, Chemistry 2020.']
  ];
  D['rdna-biosensors'] = [
    ['Parts of a biosensor', 'Bioreceptor (enzyme, antibody, DNA, cell) + transducer (electrochemical, optical, piezoelectric, thermal) + signal processor.'],
    ['Glucose biosensor', 'Glucose oxidase: glucose + O_{2} ⇒ gluconolactone + H_{2}O_{2}; measure O_{2} drop, H_{2}O_{2} (amperometric at Pt) or use a mediator (ferrocene) in second-generation sensors. Clark and Lyons (1962) idea; Updike and Hicks (1967) first enzyme electrode.'],
    ['Surface plasmon resonance', 'Label-free optical sensing of binding at a gold surface; gives association/dissociation rate constants and K_{D} (Biacore).'],
    ['Biosensor performance terms', 'Sensitivity (signal per unit analyte), selectivity, limit of detection, linear range, response time, stability, reproducibility.'],
    ['Biosensor types by transducer', 'Electrochemical (amperometric, potentiometric, conductometric), optical (SPR, fluorescence, colorimetric lateral-flow), piezoelectric (QCM), calorimetric, FET-based (ISFET).']
  ];
  D['rdna-dna-protein-protein-protein-interaction-'] = [
    ['Yeast two-hybrid', 'Bait fused to a DNA-binding domain, prey to an activation domain; interaction reconstitutes a transcription factor and switches on a reporter (HIS3, lacZ). Detects in-vivo binary interactions; false positives common.'],
    ['EMSA (gel shift)', 'Labelled DNA probe + protein extract run on a native gel; bound DNA migrates slower. Specificity shown by competition with unlabelled probe (cold competitor) or antibody supershift.'],
    ['DNase I footprinting', 'Protein protects its binding site from DNase I ⇒ gap ("footprint") in the ladder on a sequencing gel. Gives the exact binding sequence.'],
    ['ChIP and ChIP-seq', 'Crosslink (formaldehyde) ⇒ shear chromatin ⇒ immunoprecipitate with antibody to the protein ⇒ purify DNA ⇒ qPCR, microarray (ChIP-chip) or sequencing. Shows in-vivo binding sites.'],
    ['Pull-down and co-immunoprecipitation', 'Pull-down: tagged bait protein on a resin captures partners.\nCo-IP: antibody to one protein brings down its partners from a lysate; detected by western blot.'],
    ['FRET and BiFC', 'FRET: energy transfer between donor and acceptor fluorophores < 10 nm apart ⇒ interaction in live cells.\nBiFC: split fluorescent protein halves rejoin when partners interact.'],
    ['Other interaction methods', 'Crosslinking + MS, tandem affinity purification (TAP), protein microarrays, phage display, SPR and ITC (affinity and thermodynamics), one-hybrid and three-hybrid.']
  ];
  D['rdna-genomics-proteomics'] = [
    ['Structural, functional and comparative genomics', 'Structural: sequence and map the genome.\nFunctional: what genes do (transcriptomics, knockouts, RNAi).\nComparative: compare genomes across species (orthologues, synteny).'],
    ['Human Genome Project', '1990–2003; public consortium (hierarchical shotgun with BAC clones) and Celera (whole-genome shotgun); ≈ 3.1 Gb, ~20 000 genes.'],
    ['Proteomics methods', '2D gel electrophoresis (IEF by pI, then SDS-PAGE by size), mass spectrometry (MALDI-TOF peptide mass fingerprinting, LC-MS/MS), iTRAQ/SILAC quantitation, protein microarrays.'],
    ['MS ionisation and analysers', 'Ionisation: MALDI (matrix, laser), ESI (liquid spray).\nAnalysers: TOF, quadrupole, ion trap, Orbitrap. Tandem MS/MS gives peptide sequence.'],
    ['Transcriptomics and other omics', 'Microarray and RNA-seq (expression), metabolomics (NMR, MS), interactomics, epigenomics, phenomics.']
  ];
  // ---------------- Analytical Tools ----------------
  D['rdna-microscopy-light-em-fluorescence-confoca'] = [
    ['Resolution limit (Abbe)', 'd = 0.61λ/NA (or λ/2NA). Light microscope ≈ 200 nm; electron microscope ≈ 0.1–0.2 nm. NA = n sinθ; oil immersion raises n.'],
    ['Magnification and useful limit', 'Total magnification = objective × eyepiece. Useful limit of light microscopy ≈ 1000–1500×; beyond that is empty magnification.'],
    ['Microscope types for live/unstained cells', 'Phase contrast (converts phase shifts to contrast), dark field, DIC (Nomarski, pseudo-3D).'],
    ['TEM vs SEM', 'TEM: electrons pass through ultrathin sections; internal structure; stains OsO_{4}, uranyl acetate, lead citrate.\nSEM: scans the surface, secondary electrons, 3D surface image, lower resolution; samples sputter-coated with gold.'],
    ['Fluorescence microscopy', 'Excitation filter, dichroic mirror, emission filter. Stokes shift: emission at longer wavelength. Stains: DAPI/Hoechst (DNA), FITC, rhodamine, GFP; immunofluorescence with labelled antibodies.'],
    ['Confocal microscopy', 'Point laser scanning with a pinhole that blocks out-of-focus light ⇒ optical sections and 3D stacks, better contrast. Two-photon version penetrates deeper.'],
    ['Super-resolution and other advanced microscopy', 'STED, PALM/STORM, SIM (beat the diffraction limit; Nobel 2014), cryo-EM (native structures), atomic force microscopy, TIRF (membrane events), FRAP (mobility).']
  ];
  D['rdna-spectroscopy-uv-vis-cd-ir-ms-nmr'] = [
    ['Beer–Lambert law', 'A = εcl (A = log_{10}(I_{0}/I)). ε molar extinction coefficient (M^{−1}cm^{−1}), l path length (cm). Linear only at low absorbance (A < 1).'],
    ['UV absorbance maxima', 'Protein 280 nm (Trp, Tyr, Phe); peptide bond 205–220 nm. DNA/RNA 260 nm. A_{260} = 1 ⇒ 50 µg/mL dsDNA, 40 µg/mL RNA, 33 µg/mL ssDNA.'],
    ['Purity ratios for nucleic acids', 'A_{260}/A_{280}: ≈ 1.8 pure DNA, ≈ 2.0 pure RNA (low ⇒ protein/phenol).\nA_{260}/A_{230} or A_{260}/A_{270}: checks phenol contamination.'],
    ['Circular dichroism', 'Measures differential absorption of left and right circularly polarised light. Far UV (190–250 nm): secondary structure (α-helix has minima at 208 and 222 nm, β-sheet ≈ 218 nm). Near UV (250–300 nm): tertiary structure.'],
    ['Infrared spectroscopy', 'Measures bond vibrations (cm^{−1}): C=O ~1700, O–H ~3300, amide I 1650–1660 (α-helix) vs 1630 (β-sheet). FTIR for protein secondary structure.'],
    ['Fluorescence spectroscopy', 'Intrinsic probe: tryptophan (excite 280 nm, emit ~340 nm; blue shift when buried). Quenching and FRET report folding and binding; extrinsic probe ANS binds hydrophobic patches.'],
    ['NMR spectroscopy', 'Nuclei with spin ½ (^{1}H, ^{13}C, ^{15}N, ^{31}P) in a magnetic field. Chemical shift (ppm), coupling, NOE (distance < 5 Å). Solves structures of proteins up to ~30 kDa; needs concentrated, isotope-labelled samples.'],
    ['Mass spectrometry basics', 'Measures mass-to-charge ratio m/z. Protein MW from the charge envelope (ESI) or single-charge peak (MALDI). Used for peptide mass fingerprinting, PTM mapping, sequencing.'],
    ['X-ray crystallography vs NMR vs cryo-EM', 'Crystallography: needs crystals, no size limit, Bragg’s law nλ = 2d sinθ, resolution in Å.\nNMR: solution state, dynamics, small proteins.\nCryo-EM: large complexes, no crystals needed.']
  ];
  D['rdna-electrophoresis'] = [
    ['Why DNA separates by size in agarose', 'DNA is uniformly negative, so mobility depends on size and conformation: mobility is roughly inversely proportional to log(bp). Supercoiled runs fastest, then linear, then nicked circular.'],
    ['Agarose vs polyacrylamide', 'Agarose 0.5–2%: 100 bp–50 kb, native.\nPolyacrylamide: 1 bp resolution for small fragments and for proteins; needed for sequencing gels.'],
    ['SDS-PAGE', 'SDS denatures and coats proteins with uniform negative charge; separation by size only. β-mercaptoethanol/DTT breaks disulfides. Log MW vs relative mobility is linear.'],
    ['Native vs denaturing gel', 'Native: keeps structure and activity (zymogram, EMSA). Denaturing: SDS/urea/formaldehyde, size only.'],
    ['Isoelectric focusing and 2D gels', 'IEF: pH gradient, protein stops where pH = pI. 2D: IEF then SDS-PAGE ⇒ separates by pI and size.'],
    ['DNA and protein stains', 'DNA: ethidium bromide (intercalates, UV), SYBR Safe, silver.\nProtein: Coomassie (~50 ng), silver stain (~1 ng), SYPRO Ruby.'],
    ['Pulsed-field gel electrophoresis', 'Alternating field directions separate very large DNA (up to several Mb), e.g. whole chromosomes.'],
    ['Capillary electrophoresis', 'Thin capillary, high voltage, electro-osmotic flow; high resolution, automated; used in Sanger sequencing and STR typing.']
  ];
  D['rdna-microarrays'] = [
    ['DNA microarray principle', 'Thousands of known probes fixed in a grid; labelled sample cDNA hybridises; fluorescence per spot gives relative abundance.'],
    ['Two-colour microarray', 'Test sample Cy5 (red) and reference Cy3 (green) co-hybridised; ratio shown as red (up), green (down), yellow (equal). Affymetrix GeneChip uses one colour with short oligo probes.'],
    ['Microarray data analysis', 'Image quantitation ⇒ background subtraction ⇒ normalisation (LOWESS, quantile) ⇒ log_{2} ratios ⇒ statistics (t-test with FDR) ⇒ clustering/heat map.'],
    ['Types of arrays', 'Expression array, SNP genotyping array, array CGH (copy number), tiling array, ChIP-chip, protein and antibody arrays, tissue microarray.'],
    ['Microarray vs RNA-seq', 'Array: needs known sequences, limited dynamic range, cheaper.\nRNA-seq: finds new transcripts and isoforms, wider dynamic range, more data handling.']
  ];
  D['rdna-enzymatic-assays'] = [
    ['Continuous vs discontinuous assay', 'Continuous (kinetic): watch product form in real time (e.g. NADH at 340 nm).\nDiscontinuous (fixed-time): stop the reaction and measure product at set times.'],
    ['Coupled assay', 'Hard-to-detect reaction linked to an indicator reaction (e.g. hexokinase assay coupled to G6PDH making NADPH, read at 340 nm). Indicator enzyme must be in excess.'],
    ['Measuring initial velocity properly', 'Use < 10% substrate conversion, excess substrate, constant temperature and pH, enzyme in the linear range; blank without enzyme.'],
    ['NAD(P)H absorbance', 'Reduced forms absorb at 340 nm (ε = 6220 M^{−1}cm^{−1}); oxidised forms do not. Basis of most dehydrogenase assays.'],
    ['Chromogenic and fluorogenic substrates', 'pNPP (phosphatase, yellow pNP at 405 nm), ONPG and X-gal (β-galactosidase), ABTS/TMB (peroxidase), 4-MU derivatives (fluorescent), FRET peptides for proteases.'],
    ['Protein estimation methods', 'Bradford (Coomassie dye, 595 nm, fast), Lowry (Cu + Folin, 750 nm), BCA (Cu reduction, 562 nm, detergent tolerant), UV 280 nm (needs no reagent), Kjeldahl (total N).'],
    ['Specific activity and purification fold', 'Specific activity = units per mg protein.\nPurification fold = specific activity after ÷ before.\nYield (%) = total units after ÷ total units before × 100.']
  ];
  D['rdna-immunoassays-elisa-ria-ihc'] = [
    ['ELISA formats', 'Direct: labelled primary antibody.\nIndirect: labelled secondary (used in HIV test).\nSandwich: capture + detection antibody, needs two epitopes, very sensitive for antigens.\nCompetitive: signal falls as analyte rises; for small antigens (haptens).'],
    ['Common ELISA enzymes and substrates', 'HRP with TMB (blue ⇒ yellow with acid) or ABTS; alkaline phosphatase with pNPP (yellow). Read at 450 nm (TMB) or 405 nm (pNPP). Stop solution fixes the colour.'],
    ['Radioimmunoassay', 'Yalow and Berson: competition between labelled (^{125}I) and unlabelled antigen for limited antibody; very sensitive but radioactive, now mostly replaced by ELISA/chemiluminescence.'],
    ['Immunohistochemistry and immunofluorescence', 'Antibody detection of antigens in tissue sections (IHC: enzyme + chromogen DAB) or cells (IF: fluorophore). Needs fixation, permeabilisation, blocking, and controls.'],
    ['Precipitation and agglutination tests', 'Ouchterlony double diffusion (precipitin lines, identity/partial identity/non-identity), radial immunodiffusion (Mancini, ring area ∝ concentration), immunoelectrophoresis, rocket electrophoresis (Laurell), latex agglutination, Coombs test, haemagglutination.'],
    ['Lateral flow assay', 'Strip test (pregnancy, rapid antigen): antibody–gold conjugate flows by capillarity; test line and control line. Qualitative, fast, no equipment.'],
    ['Avidity vs affinity', 'Affinity: strength of one antibody–epitope bond (K_{D}).\nAvidity: total binding strength of a multivalent antibody (IgM has low affinity, high avidity).']
  ];
  D['rdna-immunoblotting'] = [
    ['Western blot steps', 'SDS-PAGE ⇒ transfer to membrane (PVDF/nitrocellulose; wet or semi-dry) ⇒ block (BSA or milk) ⇒ primary antibody ⇒ labelled secondary ⇒ detect (chemiluminescence ECL, colorimetric or fluorescence).'],
    ['What a western blot tells you', 'Presence, apparent size and relative amount of a specific protein. Loading control needed (GAPDH, β-actin, tubulin).'],
    ['Common western blot problems', 'No signal: bad transfer, wrong antibody, too much blocking.\nHigh background: insufficient blocking or washing, too much antibody.\nExtra bands: degradation, non-specific antibody, isoforms.'],
    ['Dot blot and ELISPOT', 'Dot blot: sample spotted directly, no electrophoresis (no size information).\nELISPOT: counts individual cytokine-secreting cells as spots.']
  ];
  D['rdna-flow-cytometry'] = [
    ['Flow cytometry principle', 'Cells in a single-file stream (hydrodynamic focusing) pass a laser; detectors read forward scatter (size), side scatter (granularity) and fluorescence of labelled markers.'],
    ['FACS', 'Fluorescence-activated cell sorting: droplets carrying cells are charged and deflected by plates to sort by fluorescence.'],
    ['Applications of flow cytometry', 'Immunophenotyping (CD4 counts), cell cycle analysis (PI/DAPI DNA content: G0/G1, S, G2/M), apoptosis (annexin V + 7-AAD), viability, GFP reporters, calcium flux, bead-based multiplex assays.'],
    ['Compensation and controls', 'Spectral overlap between fluorophores corrected by compensation; need unstained, single-stain and isotype/FMO controls.']
  ];
  D['rdna-whole-genome-chip-sequencing'] = [
    ['ChIP-seq workflow and output', 'Crosslink ⇒ fragment ⇒ immunoprecipitate (antibody to TF or histone mark) ⇒ sequence ⇒ align ⇒ peak calling (MACS) against input control. Gives genome-wide binding sites and motifs.'],
    ['Whole-genome sequencing vs whole-exome', 'WGS: whole genome including non-coding, no capture bias, more data.\nWES: capture only coding ~1–2%, cheaper, higher depth, misses regulatory variants.'],
    ['Other sequencing-based assays', 'RNA-seq (expression), ATAC-seq and DNase-seq (open chromatin), Hi-C (3D contacts), bisulfite-seq (methylation), CUT&RUN, Ribo-seq (translation).'],
    ['Variant calling pipeline', 'FASTQ ⇒ quality control (FastQC, trimming) ⇒ align (BWA, Bowtie) to BAM ⇒ mark duplicates and recalibrate ⇒ call variants (GATK) to VCF ⇒ annotate (ANNOVAR, VEP).']
  ];
  // ---------------- Computational Tools ----------------
  D['rdna-bioinformatics-databases-search'] = [
    ['Primary nucleotide databases', 'GenBank (NCBI, USA), ENA/EMBL-EBI (Europe), DDBJ (Japan) — they exchange data daily (INSDC).'],
    ['Protein sequence and structure databases', 'UniProt (Swiss-Prot curated + TrEMBL automatic), PIR; PDB for 3D structures (and wwPDB, PDBe, SCOP/CATH classification).'],
    ['Secondary/derived databases', 'Pfam (domain families, HMMs), PROSITE (motifs), InterPro (integrated), CDD, KEGG and Reactome (pathways), GO (gene ontology), OMIM (human disease), dbSNP, Ensembl, UCSC Genome Browser.'],
    ['BLAST programs', 'blastn (nucleotide vs nucleotide), blastp (protein vs protein), blastx (translated query vs protein DB), tblastn (protein query vs translated DB), tblastx, PSI-BLAST (iterative, remote homologues).'],
    ['E-value and bit score', 'E-value: number of hits of that score expected by chance in the database; smaller is better (E < 10^{−5} usually significant; it rises with database size). Bit score is database-size independent.'],
    ['BLAST vs FASTA vs Smith–Waterman', 'BLAST and FASTA are heuristic (fast, word/k-tuple seeding). Smith–Waterman is exhaustive dynamic programming: optimal but slow.'],
    ['File formats', 'FASTA (sequence), FASTQ (reads + quality), GenBank/EMBL flat file, PDB/mmCIF, SAM/BAM (alignments), VCF (variants), GFF/GTF (annotation), Newick (trees), Clustal/Stockholm (alignments).']
  ];
  D['rdna-sequence-alignment-scoring-matrices'] = [
    ['Global vs local alignment', 'Global (Needleman–Wunsch, 1970): aligns whole sequences end to end; for similar-length related sequences.\nLocal (Smith–Waterman, 1981): best matching region; for domains or very different lengths.'],
    ['Dynamic programming recursion (global)', 'F(i,j) = max{ F(i−1,j−1) + s(x_{i},y_{j}), F(i−1,j) − d, F(i,j−1) − d }. Local alignment adds 0 as a fourth option, and traceback starts at the highest cell.'],
    ['Gap penalties', 'Linear: cost = gd.\nAffine: cost = o + (g − 1)e, with opening penalty o larger than extension e (biologically more realistic: one long gap beats many short ones).'],
    ['PAM matrices', 'Dayhoff; PAM1 = 1 accepted point mutation per 100 residues. PAM matrices are multiplied for distance: PAM250 for distant, PAM30 for close sequences. Built from closely related alignments and extrapolated.'],
    ['BLOSUM matrices', 'Henikoff; from blocks of aligned, ungapped regions. BLOSUM62 built from sequences ≥ 62% identical; higher number ⇒ closer sequences. BLOSUM62 is the BLAST default; BLOSUM45 for distant.'],
    ['Matrix choice rule of thumb', 'Close sequences: PAM30/BLOSUM80.\nDistant: PAM250/BLOSUM45.\n(High PAM = distant; high BLOSUM = close.)'],
    ['Identity vs similarity vs homology', 'Identity: % exactly matching residues.\nSimilarity: includes conservative substitutions (positive score).\nHomology: shared ancestry — a conclusion, not a percentage.'],
    ['Multiple sequence alignment tools and uses', 'ClustalW/Omega (progressive, guide tree), MUSCLE, MAFFT, T-Coffee; profile HMMs (HMMER). Used for conserved motifs, phylogeny, primer design, structure prediction.']
  ];
  D['rdna-phylogenetics'] = [
    ['Tree terms', 'Node (taxon or ancestor), branch (edge, length = change), root (common ancestor), clade/monophyletic group, topology. Rooted vs unrooted; outgroup used to root.'],
    ['Distance-based tree methods', 'UPGMA (assumes equal rates, ultrametric) and neighbour joining (NJ; allows unequal rates, minimum evolution). Fast, need a distance matrix.'],
    ['Character-based methods', 'Maximum parsimony (fewest changes; can be misled by long branches), maximum likelihood and Bayesian inference (MrBayes; use a substitution model, statistically strong but slow).'],
    ['Bootstrapping', 'Resample alignment columns with replacement, rebuild trees many times (e.g. 1000); bootstrap value = % of trees with that branch. ≥ 70% is usually considered good support.'],
    ['Substitution models', 'Jukes–Cantor (equal rates), Kimura 2-parameter (transitions ≠ transversions), HKY, GTR (general), +Γ for rate variation among sites. Correct for multiple hits (saturation).'],
    ['Orthologues vs paralogues', 'Orthologues: same gene in different species (speciation).\nParalogues: gene copies within a genome (duplication). Use orthologues for species phylogeny.'],
    ['Molecular clock', 'Roughly constant substitution rate over time: divergence time ≈ distance ÷ (2 × rate). Needs calibration (fossils) and is not strictly constant.']
  ];
  D['rdna-genomics-proteomics-metabolomics-analysi'] = [
    ['RNA-seq differential expression workflow', 'Quality control ⇒ align (STAR, HISAT) or quantify (Salmon, kallisto) ⇒ counts ⇒ normalisation (TPM, FPKM for within-sample; DESeq2/edgeR for testing) ⇒ log_{2} fold change with adjusted p-value.'],
    ['Multiple testing correction', 'Bonferroni (α/n, strict) and Benjamini–Hochberg FDR (q-value, standard in omics).'],
    ['Enrichment analysis', 'GO term and pathway (KEGG, Reactome) enrichment by hypergeometric/Fisher test; GSEA uses the whole ranked list.'],
    ['Clustering and dimension reduction', 'Hierarchical clustering (heat map, dendrogram), k-means, PCA; t-SNE and UMAP for single-cell data.'],
    ['Metabolomics methods', 'NMR (quantitative, non-destructive, less sensitive) and MS with LC or GC (sensitive, needs libraries). Targeted vs untargeted; fluxomics uses ^{13}C labelling.'],
    ['Proteomics quantitation', 'Label-free (spectral counting, intensity), SILAC (metabolic labels), iTRAQ/TMT (isobaric tags), SRM/MRM for targeted quantitation.']
  ];
  D['rdna-gene-prediction-annotation'] = [
    ['Open reading frame', 'Stretch from a start codon to an in-frame stop codon. 6 reading frames in dsDNA (3 per strand). Long ORFs suggest genes in prokaryotes.'],
    ['Prokaryotic vs eukaryotic gene prediction', 'Prokaryote: dense genes, no introns, Shine–Dalgarno; ORF finding works well (Glimmer, GeneMark, Prodigal).\nEukaryote: introns, alternative splicing, large intergenic regions; needs HMMs plus evidence (GENSCAN, AUGUSTUS).'],
    ['Evidence used in annotation', 'Ab initio signals (codon bias, splice sites GT…AG, promoter, polyA), plus extrinsic evidence: RNA-seq, ESTs, protein homology (BLAST), comparative genomics.'],
    ['Structural vs functional annotation', 'Structural: where genes and features are.\nFunctional: what they do — homology transfer, domains (InterPro), GO terms, pathways.'],
    ['Codon usage and GC content clues', 'Species-specific codon bias and GC skew help find genes and horizontally transferred regions; GC3 content separates coding from non-coding.']
  ];
  D['rdna-protein-structure-prediction'] = [
    ['Secondary structure prediction', 'Chou–Fasman and GOR (propensities, ~60% accurate); modern PSIPRED uses PSI-BLAST profiles and neural networks (~80%).'],
    ['Three approaches to 3D structure prediction', 'Comparative (homology) modelling: needs a template > 30% identity (MODELLER, SWISS-MODEL).\nFold recognition/threading: for 10–30% identity.\nAb initio/de novo: no template (Rosetta).'],
    ['Deep-learning prediction', 'AlphaFold2 and RoseTTAFold predict structures from sequence with near-experimental accuracy using coevolution and attention; CASP14 breakthrough. AlphaFold DB holds predicted structures; pLDDT is the per-residue confidence.'],
    ['Model quality checks', 'Ramachandran plot (φ–ψ angles allowed regions), PROCHECK, Verify3D, RMSD to template, Z-score, GDT-TS; stereochemistry and clashes.'],
    ['Levinthal’s paradox and Anfinsen’s principle', 'Levinthal: too many conformations to search randomly ⇒ folding follows pathways/funnels.\nAnfinsen: the native fold is determined by the amino-acid sequence (thermodynamic minimum).'],
    ['Protein structure classification', 'Four classes: all-α, all-β, α/β (alternating), α+β (segregated). Databases SCOP and CATH; motifs: helix-turn-helix, β-hairpin, Rossmann fold, TIM barrel, Greek key.'],
    ['Docking and molecular dynamics', 'Docking: predicts ligand pose and binding score (AutoDock) for virtual screening.\nMD: simulates motion with a force field over time (GROMACS, AMBER) to study dynamics and stability.']
  ];
  D['rdna-metagenomics'] = [
    ['Metagenomics', 'Sequencing DNA straight from an environmental sample without culturing, so uncultured organisms (> 99%) are included.'],
    ['Amplicon vs shotgun metagenomics', 'Amplicon (16S rRNA for bacteria, ITS for fungi): who is there, cheap, PCR bias, limited to taxonomy.\nShotgun: all DNA; taxonomy + function, assembly into MAGs (metagenome-assembled genomes), costlier.'],
    ['Why 16S rRNA is used for identification', 'Universal, has conserved regions (for primers) and variable regions V1–V9 (for discrimination), ~1500 bp, large reference databases (SILVA, Greengenes, RDP).'],
    ['Diversity measures', 'Alpha diversity: within a sample (richness, Shannon, Simpson, Chao1).\nBeta diversity: between samples (Bray–Curtis, UniFrac), shown by PCoA/NMDS.'],
    ['Applications of metagenomics', 'Human microbiome, soil and ocean surveys, bioprospecting for new enzymes, bioremediation monitoring, pathogen detection, functional screening of metagenomic libraries.']
  ];
  D['rdna-metabolic-engineering-systems-biology'] = [
    ['Metabolic engineering', 'Targeted change of metabolic pathways (overexpression, knockout, new pathways) to improve a product, guided by flux analysis.'],
    ['Metabolic flux analysis and ^{13}C MFA', 'Solve intracellular fluxes from measured uptake/secretion rates and stoichiometry; ^{13}C labelling resolves parallel and cyclic pathways.'],
    ['Flux balance analysis', 'Steady state: S·v = 0 with bounds on v; linear programming maximises an objective (usually growth). Needs no kinetic parameters; genome-scale models (iJO1366 for E. coli).'],
    ['Metabolic control analysis', 'Flux control coefficient C = (∂J/J)/(∂E/E); summation theorem ΣC = 1 ⇒ control is shared, rarely one "rate-limiting" step. Elasticity coefficients describe local kinetics.'],
    ['Synthetic biology tools', 'Standard parts (BioBricks), promoter and RBS libraries, toggle switches, oscillators (repressilator), riboswitches, genome-scale editing (MAGE), CRISPRi/a; chassis organisms.'],
    ['Famous metabolic engineering successes', 'Artemisinic acid in yeast, 1,3-propanediol in E. coli, farnesene, lycopene and carotenoids, amino acid overproducers (Corynebacterium), opioid precursors in yeast.'],
    ['Systems biology approach', 'Iterative cycle: measure omics ⇒ build a model ⇒ predict ⇒ test ⇒ refine. Models: ODE kinetic, stoichiometric (FBA), Boolean networks, agent-based.']
  ];
})(self.DECK = self.DECK || {});
