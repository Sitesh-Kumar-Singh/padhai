/* Revision flashcards: General Biology (biochemistry, microbiology, immunology).
   Markup: x^{2} power, C_{s} subscript, **bold**, \n new line. Add new cards at the END of a topic. */
(function (D) {
  // ---------------- Biochemistry ----------------
  D['bio-biomolecules-structure-function'] = [
    ['Levels of protein structure', 'Primary: amino-acid sequence (peptide bonds)\nSecondary: α-helix, β-sheet (backbone H-bonds)\nTertiary: 3D fold (side-chain interactions, disulfides)\nQuaternary: subunit assembly'],
    ['α-helix numbers', '3.6 residues per turn, rise 1.5 Å per residue, pitch 5.4 Å. Right-handed. H-bond C=O of residue i to N–H of i + 4. Proline breaks helices.'],
    ['Henderson–Hasselbalch equation', 'pH = pK_{a} + log([A^{−}]/[HA]). Best buffering at pH = pK_{a} ± 1.'],
    ['Isoelectric point (pI) of an amino acid without ionisable side chain', 'pI = (pK_{1} + pK_{2})/2. Acidic aa: average of the two lowest pKs; basic aa: average of the two highest.'],
    ['Glycosidic bonds in common sugars', 'Maltose: Glc α1→4 Glc\nLactose: Gal β1→4 Glc\nSucrose: Glc α1→β2 Fru (non-reducing)\nCellulose: β1→4; starch/glycogen: α1→4 with α1→6 branches'],
    ['DNA B-form dimensions', 'Right-handed, 10.5 bp per turn, 3.4 Å rise per bp (pitch ≈ 3.4–3.6 nm), diameter 2 nm. Major and minor grooves. A-form: right, 11 bp; Z-form: left-handed, 12 bp.'],
    ['Chargaff’s rule and Tm', 'dsDNA: A = T, G = C, so (A + G) = (C + T).\nTm rises with GC content (3 H-bonds vs 2) and salt.'],
    ['Saturated vs unsaturated fatty acids', 'Saturated: no C=C, high melting point. Unsaturated: cis double bonds put kinks, lower melting point. Notation 18:1(Δ9) = 18 C, one double bond at C9.'],
    ['Essential amino acids (mnemonic PVT TIM HaLL)', 'Phe, Val, Thr, Trp, Ile, Met, His, Leu, Lys (Arg conditionally).']
  ];
  D['bio-membranes-channels-pumps'] = [
    ['Fluid mosaic model', 'Singer & Nicolson (1972): lipid bilayer with proteins floating in it; lipids and proteins move laterally; flip-flop is rare (needs flippases).'],
    ['Passive vs active transport', 'Passive (simple/facilitated diffusion, channels, uniporters): down the gradient, no energy.\nActive: against the gradient. Primary uses ATP (pumps); secondary uses an ion gradient (symport/antiport).'],
    ['Na⁺/K⁺-ATPase stoichiometry', 'Per ATP: 3 Na⁺ out, 2 K⁺ in. P-type ATPase, electrogenic, inhibited by ouabain.'],
    ['Types of ATPase pumps', 'P-type: phosphorylated intermediate (Na⁺/K⁺, Ca²⁺)\nV-type: acidify vacuoles/lysosomes\nF-type: ATP synthase\nABC transporters: ATP-binding cassette (MDR, CFTR)'],
    ['Nernst equation', 'E = (RT/zF) ln([ion]_{out}/[ion]_{in}) ≈ (61.5/z) log(out/in) mV at 37 °C'],
    ['Free energy of transport', 'ΔG = RT ln(C_{2}/C_{1}) + zFΔψ'],
    ['Michaelis–Menten for carriers', 'Facilitated transport saturates: V = V_{max}[S]/(K_{t} + [S]); simple diffusion is linear in concentration.']
  ];
  D['bio-molecular-motors-action-potential'] = [
    ['Three families of molecular motors', 'Myosin: on actin (muscle, cytokinesis)\nKinesin: on microtubules, mostly to the + end (anterograde)\nDynein: on microtubules to the − end (retrograde, cilia)'],
    ['Resting membrane potential of a neuron', 'About −70 mV, mainly from K⁺ leak and the Na⁺/K⁺ pump.'],
    ['Phases of an action potential', 'Threshold ≈ −55 mV ⇒ voltage-gated Na⁺ open (depolarisation to ≈ +30 mV) ⇒ Na⁺ inactivate, K⁺ open (repolarisation) ⇒ hyperpolarisation ⇒ refractory period.'],
    ['Goldman–Hodgkin–Katz equation', 'V_{m} = (RT/F) ln[(P_{K}[K]_{o} + P_{Na}[Na]_{o} + P_{Cl}[Cl]_{i}) / (P_{K}[K]_{i} + P_{Na}[Na]_{i} + P_{Cl}[Cl]_{o})]'],
    ['Sliding filament model of muscle contraction', 'Ca²⁺ binds troponin C ⇒ tropomyosin moves ⇒ myosin heads bind actin; ATP hydrolysis drives the power stroke; ATP binding releases the head.']
  ];
  D['bio-metabolic-regulation'] = [
    ['Rate-limiting enzymes of major pathways', 'Glycolysis: PFK-1\nGluconeogenesis: fructose-1,6-bisphosphatase\nTCA: isocitrate dehydrogenase\nFA synthesis: acetyl-CoA carboxylase\nCholesterol: HMG-CoA reductase\nGlycogen: glycogen phosphorylase / synthase'],
    ['Regulators of PFK-1', 'Activated by AMP, ADP, fructose-2,6-bisphosphate.\nInhibited by ATP, citrate, H⁺.'],
    ['Insulin vs glucagon effects', 'Insulin (fed): glycolysis, glycogen and fat synthesis ↑ (dephosphorylation).\nGlucagon (fasting): gluconeogenesis, glycogenolysis, lipolysis ↑ (cAMP–PKA phosphorylation).'],
    ['AMPK', 'Energy sensor activated by high AMP/ATP. Switches on catabolism (glucose uptake, FA oxidation), switches off synthesis (ACC, HMG-CoA reductase).'],
    ['Ways enzymes are regulated', 'Allosteric effectors, covalent modification (phosphorylation), feedback inhibition, zymogen cleavage, enzyme amount (induction/repression), compartmentation.']
  ];
  D['bio-glycolysis-tca-cycle'] = [
    ['Net yield of glycolysis per glucose', '2 pyruvate + 2 ATP (net) + 2 NADH. 4 ATP made, 2 used (hexokinase, PFK-1).'],
    ['Irreversible steps of glycolysis', 'Hexokinase/glucokinase, phosphofructokinase-1, pyruvate kinase.'],
    ['Substrate-level phosphorylation steps in glycolysis', 'Phosphoglycerate kinase (1,3-BPG ⇒ 3-PG) and pyruvate kinase (PEP ⇒ pyruvate).'],
    ['Pyruvate dehydrogenase complex', 'Pyruvate ⇒ acetyl-CoA + CO_{2} + NADH. Cofactors: TPP, lipoate, CoA, FAD, NAD⁺ (B1, B2, B3, B5, lipoic acid).'],
    ['Yield of one turn of the TCA cycle', '3 NADH + 1 FADH_{2} + 1 GTP (ATP) + 2 CO_{2}.'],
    ['TCA steps that release CO_{2} and make NADH', 'Isocitrate DH and α-ketoglutarate DH (both CO_{2} + NADH); malate DH (NADH); succinate DH gives FADH_{2} (complex II).'],
    ['Total ATP from one glucose (aerobic)', '≈ 30–32 ATP (2.5 per NADH, 1.5 per FADH_{2}); older textbooks say 36–38.'],
    ['Fermentation end products', 'Homolactic: 2 lactate (2 ATP)\nAlcoholic (yeast): 2 ethanol + 2 CO_{2}\nBoth regenerate NAD⁺ for glycolysis.']
  ];
  D['bio-fatty-acid-oxidation'] = [
    ['Where β-oxidation happens and how fatty acids get there', 'Mitochondrial matrix. Activated to acyl-CoA in cytosol; carnitine shuttle (CPT-I, rate-limiting, inhibited by malonyl-CoA) carries them in.'],
    ['Products of one β-oxidation cycle', '1 FADH_{2} + 1 NADH + 1 acetyl-CoA; chain shortened by 2 C.'],
    ['ATP yield of palmitate (C16)', '7 cycles: 7 FADH_{2} + 7 NADH + 8 acetyl-CoA ⇒ 106 ATP net (108 − 2 for activation).'],
    ['Odd-chain fatty acids', 'Last cycle gives propionyl-CoA ⇒ methylmalonyl-CoA ⇒ succinyl-CoA (needs biotin and vitamin B12).'],
    ['Ketone bodies', 'Acetoacetate, β-hydroxybutyrate, acetone. Made in liver mitochondria in fasting; used by heart, muscle, brain.']
  ];
  D['bio-photosynthesis-respiration-etc'] = [
    ['Electron transport chain complexes', 'I: NADH dehydrogenase (4 H⁺)\nII: succinate dehydrogenase (0 H⁺)\nIII: cytochrome bc1 (4 H⁺)\nIV: cytochrome c oxidase (2 H⁺), reduces O_{2} to H_{2}O\nMobile carriers: ubiquinone, cytochrome c'],
    ['ETC inhibitors', 'Complex I: rotenone, amytal\nComplex III: antimycin A\nComplex IV: cyanide, CO, azide\nATP synthase: oligomycin\nUncouplers: 2,4-DNP, thermogenin (UCP1)'],
    ['P/O ratio', 'NADH ≈ 2.5, FADH_{2} ≈ 1.5 ATP per O atom. About 4 H⁺ per ATP (3 synthase + 1 transport).'],
    ['Chemiosmotic theory and proton-motive force', 'Mitchell: ETC pumps H⁺ out; ATP synthase uses the gradient.\nΔp = Δψ − (2.303RT/F)ΔpH'],
    ['Light reactions of photosynthesis', 'In thylakoid. PSII (P680) splits water, releases O_{2}; PSI (P700) reduces NADP⁺. Z-scheme; products ATP + NADPH.'],
    ['Calvin cycle per CO_{2} and per glucose', 'Per CO_{2}: 3 ATP + 2 NADPH. Per glucose (6 CO_{2}): 18 ATP + 12 NADPH. RuBisCO fixes CO_{2} to RuBP.'],
    ['C3 vs C4 vs CAM plants', 'C3: first product 3-PGA, photorespiration high.\nC4: PEP carboxylase, first product oxaloacetate (4C), Kranz anatomy, e.g. maize, sugarcane.\nCAM: fixes CO_{2} at night, stomata open at night (cacti, pineapple).']
  ];
  D['bio-enzyme-classification-regulation'] = [
    ['EC classes 1–7', '1 Oxidoreductases\n2 Transferases\n3 Hydrolases\n4 Lyases\n5 Isomerases\n6 Ligases\n7 Translocases\nMnemonic: Over The HiLL I Learnt Twice'],
    ['Allosteric enzymes: kinetics', 'Sigmoidal v vs [S] (cooperativity), not Michaelis–Menten. Hill coefficient n > 1 positive, < 1 negative cooperativity. Often multimeric.'],
    ['Hill equation', 'θ = [S]^{n}/(K + [S]^{n}); log(θ/(1 − θ)) = n log[S] − log K'],
    ['Zymogens (examples)', 'Inactive precursors activated by cleavage: trypsinogen (by enteropeptidase), chymotrypsinogen, pepsinogen, prothrombin.'],
    ['Cofactor, coenzyme, prosthetic group, holoenzyme', 'Cofactor: non-protein helper (metal ion or organic). Coenzyme: organic, loosely bound. Prosthetic group: tightly bound. Holoenzyme = apoenzyme + cofactor.'],
    ['Units of enzyme activity', '1 U = 1 µmol substrate per min. 1 katal = 1 mol per s. Specific activity = units per mg protein (rises with purification).']
  ];
  D['bio-enzyme-kinetics-michaelis-menten'] = [
    ['Michaelis–Menten equation', 'v = V_{max}[S] / (K_{m} + [S])'],
    ['Meaning of K_{m}', '[S] at which v = V_{max}/2. Lower K_{m} = higher apparent affinity. K_{m} = (k_{−1} + k_{2})/k_{1}.'],
    ['k_{cat} and catalytic efficiency', 'k_{cat} = V_{max}/[E]_{T} (turnover number).\nEfficiency = k_{cat}/K_{m}; diffusion limit ≈ 10^{8}–10^{9} M^{−1}s^{−1}.'],
    ['Lineweaver–Burk plot', '1/v = (K_{m}/V_{max})(1/[S]) + 1/V_{max}\ny-intercept 1/V_{max}, x-intercept −1/K_{m}, slope K_{m}/V_{max}'],
    ['Eadie–Hofstee and Hanes–Woolf plots', 'Eadie–Hofstee: v vs v/[S], slope −K_{m}, y-int V_{max}\nHanes–Woolf: [S]/v vs [S], slope 1/V_{max}, x-int −K_{m}'],
    ['v when [S] = K_{m}, 3K_{m}, 9K_{m}', 'V_{max}/2, 3V_{max}/4, 9V_{max}/10. ([S] = 9K_{m} needed for 90% V_{max}.)'],
    ['Assumptions of Michaelis–Menten', 'Steady state of ES (Briggs–Haldane) or rapid equilibrium; [S] ≫ [E]; initial rates (no product, no reverse reaction).'],
    ['Integrated MM equation (batch time)', 'V_{max}·t = ([S]_{0} − [S]) + K_{m} ln([S]_{0}/[S])']
  ];
  D['bio-enzyme-inhibition'] = [
    ['Competitive inhibition', 'Binds free E at the active site. K_{m} ↑ (apparent K_{m}·α), V_{max} same. LB lines meet on the y-axis. Overcome by more substrate.'],
    ['Uncompetitive inhibition', 'Binds only ES. Both K_{m} and V_{max} fall by the same factor (α′). LB lines parallel.'],
    ['Non-competitive (pure) inhibition', 'Binds E and ES equally. V_{max} ↓, K_{m} same. LB lines meet on the x-axis.'],
    ['Mixed inhibition', 'Binds E and ES with different K_{i}. V_{max} ↓, K_{m} up or down. LB lines meet off the axes.'],
    ['α factor for competitive inhibition', 'α = 1 + [I]/K_{i}; v = V_{max}[S]/(αK_{m} + [S])'],
    ['Irreversible inhibitors (examples)', 'Covalent: DIFP (serine proteases), iodoacetamide (Cys). Suicide (mechanism-based): penicillin (transpeptidase), aspirin (COX), allopurinol (xanthine oxidase).'],
    ['Substrate inhibition rate law', 'v = V_{max}[S]/(K_{m} + [S] + [S]^{2}/K_{si}); maximum rate at [S] = √(K_{m}K_{si})']
  ];
  // ---------------- Microbiology ----------------
  D['bio-history-of-microbiology'] = [
    ['Antonie van Leeuwenhoek', 'First to see microbes ("animalcules") with a simple microscope, 1670s. Father of microbiology.'],
    ['Louis Pasteur', 'Swan-neck flask disproved spontaneous generation; fermentation by microbes; pasteurisation; vaccines for rabies and anthrax.'],
    ['Robert Koch', 'Koch’s postulates; isolated Bacillus anthracis, Mycobacterium tuberculosis, Vibrio cholerae; pure culture on solid media (agar, with Hesse).'],
    ['Other milestones', 'Jenner: smallpox vaccine (1796)\nLister: antiseptic surgery (phenol)\nFleming: penicillin (1928)\nWinogradsky and Beijerinck: soil microbiology, enrichment culture; Beijerinck named "virus"\nIvanovsky: TMV filterable agent (1892)'],
    ['Koch’s postulates', '1 Microbe present in every case of the disease\n2 Isolated in pure culture\n3 Pure culture causes the disease in a healthy host\n4 Re-isolated from that host']
  ];
  D['bio-bacterial-classification-diversity'] = [
    ['Three-domain system', 'Carl Woese (1990), based on 16S/18S rRNA: Bacteria, Archaea, Eukarya.'],
    ['Basis of modern bacterial classification', '16S rRNA sequence (≥ 97–98.7% similarity ≈ same species), DNA–DNA hybridisation (≥ 70%), GC content, phenotype (polyphasic taxonomy). Reference: Bergey’s Manual.'],
    ['Bacterial shapes', 'Coccus (round), bacillus (rod), vibrio (comma), spirillum (rigid spiral), spirochete (flexible spiral). Arrangements: strepto- (chains), staphylo- (clusters), diplo- (pairs).'],
    ['Groups by oxygen need', 'Obligate aerobe, obligate anaerobe (no catalase/SOD), facultative anaerobe, microaerophile, aerotolerant anaerobe.'],
    ['Groups by temperature', 'Psychrophile (< 15 °C), mesophile (20–45 °C), thermophile (45–80 °C), hyperthermophile (> 80 °C).'],
    ['Nutritional types', 'Energy: photo- / chemo-; electrons: litho- / organo-; carbon: auto- (CO_{2}) / hetero-. E.g. E. coli is a chemoorganoheterotroph; cyanobacteria are photolithoautotrophs.']
  ];
  D['bio-cell-wall-gram-archaea'] = [
    ['Gram-positive vs Gram-negative wall', 'Gram +: thick peptidoglycan, teichoic acids, no outer membrane, stains purple.\nGram −: thin peptidoglycan, outer membrane with LPS, periplasm, stains pink.'],
    ['Steps of Gram staining', 'Crystal violet ⇒ iodine (mordant) ⇒ alcohol/acetone decolourise ⇒ safranin counterstain.'],
    ['Peptidoglycan structure', 'NAG–NAM backbone (β1→4), tetrapeptide on NAM cross-linked; Gram + often via pentaglycine bridge. Lysozyme cuts NAG–NAM; penicillin blocks transpeptidation.'],
    ['LPS parts', 'Lipid A (endotoxin), core polysaccharide, O-antigen.'],
    ['Archaea vs bacteria', 'Archaea: ether-linked branched (isoprenoid) lipids, no peptidoglycan (some have pseudomurein with NAT and β1→3), histones in some, RNA polymerase like eukaryotes, resistant to many antibiotics.'],
    ['Acid-fast bacteria', 'Mycobacterium: mycolic acid in the wall; Ziehl–Neelsen stain (carbol fuchsin retained, red).']
  ];
  D['bio-microbial-techniques'] = [
    ['Sterilisation methods and conditions', 'Autoclave: 121 °C, 15 psi, 15–20 min\nHot air oven: 160 °C 2 h / 170 °C 1 h\nFiltration: 0.22 µm\nRadiation: UV (surfaces), gamma (plastics)'],
    ['Pure culture techniques', 'Streak plate, spread plate, pour plate, serial dilution.'],
    ['Selective vs differential media', 'Selective: lets some grow, blocks others (MacConkey with bile salts, Mannitol salt agar).\nDifferential: shows a difference (MacConkey: lactose fermenters pink; blood agar: haemolysis).'],
    ['CFU calculation', 'CFU/mL = colonies ÷ (dilution × volume plated). Count plates with 30–300 colonies.'],
    ['Staining types', 'Simple, differential (Gram, acid-fast), special: endospore (malachite green, Schaeffer–Fulton), capsule (negative stain, India ink), flagella.'],
    ['Preservation of cultures', 'Short: refrigerated slants, subculture. Long: lyophilisation, glycerol stocks at −80 °C, liquid nitrogen (−196 °C).']
  ];
  D['bio-microbial-growth-nutrition'] = [
    ['Phases of a batch growth curve', 'Lag ⇒ exponential (log) ⇒ stationary ⇒ death (decline).'],
    ['Generation time and growth rate', 'N = N_{0}·2^{n}, n = generations\ng = t/n; µ = ln2/g = 0.693/t_{d}\nn = (log N − log N_{0})/0.301'],
    ['Specific growth rate', 'µ = (1/X)(dX/dt); in exponential phase X = X_{0}e^{µt}'],
    ['Macronutrients and their roles', 'C, H, O, N, P, S (biomolecules), K, Mg, Ca, Fe. Approximate biomass formula CH_{1.8}O_{0.5}N_{0.2}.'],
    ['Growth factors', 'Organic compounds a cell can’t make: amino acids, purines/pyrimidines, vitamins. Auxotroph needs them; prototroph doesn’t.'],
    ['Diauxic growth', 'Two log phases separated by a lag when two sugars are present, e.g. glucose used before lactose (catabolite repression).'],
    ['Ways to measure growth', 'Direct count (haemocytometer, Petroff–Hausser), viable count (CFU), turbidity (OD_{600}), dry weight, protein, ATP.']
  ];
  D['bio-lac-trp-ara-operons'] = [
    ['lac operon genes', 'lacZ (β-galactosidase), lacY (permease), lacA (transacetylase); lacI makes the repressor. Inducer: allolactose (or IPTG).'],
    ['lac operon expression in four conditions', 'Glucose −, lactose +: high (repressor off, cAMP–CAP on)\nGlucose +, lactose +: low\nLactose −: off (repressor bound)\nGlucose +, lactose −: off'],
    ['Catabolite repression of lac', 'Low glucose ⇒ high cAMP ⇒ cAMP–CAP (CRP) binds near the promoter ⇒ positive control.'],
    ['lac mutants: I^{−}, O^{c}, I^{s}', 'I^{−}: constitutive (recessive, trans)\nO^{c}: constitutive, cis-dominant\nI^{s} (super-repressor): never induced, dominant'],
    ['trp operon control', 'Repressible: Trp + repressor binds operator (negative). Attenuation: leader peptide with Trp codons; high Trp ⇒ 3:4 terminator hairpin forms ⇒ transcription stops.'],
    ['ara operon (araBAD) control', 'AraC is both repressor and activator. No arabinose: AraC dimer loops DNA (O_{2}–I_{1}), off. Arabinose: AraC binds I_{1}–I_{2}, with cAMP–CAP, activates.']
  ];
  D['bio-nitrogen-fixation'] = [
    ['Overall reaction of nitrogenase', 'N_{2} + 8H⁺ + 8e^{−} + 16 ATP ⇒ 2NH_{3} + H_{2} + 16 ADP + 16 P_{i}'],
    ['Nitrogenase structure', 'Fe protein (dinitrogenase reductase) + MoFe protein (dinitrogenase, FeMo-cofactor). Very O_{2}-sensitive.'],
    ['How nitrogen fixers protect nitrogenase from O_{2}', 'Leghaemoglobin in root nodules, heterocysts in cyanobacteria (Anabaena), high respiration (Azotobacter), anaerobic lifestyle.'],
    ['Free-living vs symbiotic N_{2} fixers', 'Free-living: Azotobacter (aerobic), Clostridium (anaerobic), cyanobacteria\nSymbiotic: Rhizobium (legumes), Frankia (non-legumes, e.g. alder), Anabaena with Azolla'],
    ['Nodulation genes', 'nod (Nod factors, triggered by plant flavonoids), nif (nitrogenase), fix genes.'],
    ['Nitrogen cycle steps', 'Fixation ⇒ ammonification ⇒ nitrification (Nitrosomonas: NH_{3}⇒NO_{2}^{−}; Nitrobacter: NO_{2}^{−}⇒NO_{3}^{−}) ⇒ denitrification (Pseudomonas) back to N_{2}. Anammox: NH_{4}⁺ + NO_{2}^{−} ⇒ N_{2}.']
  ];
  D['bio-host-pathogen-interaction-disease'] = [
    ['Virulence factors', 'Adhesins/pili, capsule (anti-phagocytic), invasins, toxins, siderophores, IgA protease, biofilms, antigenic variation.'],
    ['Exotoxin vs endotoxin', 'Exotoxin: secreted protein, heat-labile, very potent, can be made into toxoid (tetanus, diphtheria, cholera).\nEndotoxin: LPS lipid A of Gram −, heat-stable, fever and shock, no toxoid.'],
    ['A–B toxins (examples)', 'Diphtheria and Pseudomonas exotoxin A: ADP-ribosylate EF-2\nCholera toxin: ADP-ribosylates Gs ⇒ cAMP ↑\nPertussis: ADP-ribosylates Gi\nShiga toxin: cuts 28S rRNA'],
    ['Common diseases and agents', 'Tuberculosis: Mycobacterium tuberculosis\nCholera: Vibrio cholerae\nTyphoid: Salmonella Typhi\nMalaria: Plasmodium\nAIDS: HIV\nTetanus: Clostridium tetani'],
    ['Type III secretion system', 'Needle-like injectisome that delivers effector proteins straight into host cells (Salmonella, Shigella, Yersinia, Pseudomonas).'],
    ['Infectivity terms', 'Pathogenicity: ability to cause disease. Virulence: degree of it (LD_{50}, ID_{50}). Opportunistic pathogen: causes disease only in weak hosts.']
  ];
  D['bio-antibiotics-resistance'] = [
    ['Antibiotics that block cell-wall synthesis', 'β-lactams (penicillins, cephalosporins, carbapenems): bind PBPs, block transpeptidation\nVancomycin: binds D-Ala-D-Ala\nBacitracin: blocks bactoprenol recycling\nCycloserine, fosfomycin: early steps'],
    ['Antibiotics that block protein synthesis', '30S: aminoglycosides (streptomycin, misreading), tetracyclines (block tRNA binding)\n50S: chloramphenicol (peptidyl transferase), macrolides (erythromycin), lincosamides, linezolid\nMnemonic: buy AT 30, CCEL at 50 (clindamycin, chloramphenicol, erythromycin, linezolid)'],
    ['Antibiotics on nucleic acids and metabolism', 'Quinolones: DNA gyrase/topo IV\nRifampicin: RNA polymerase β subunit\nSulfonamides: dihydropteroate synthase (PABA analogue)\nTrimethoprim: dihydrofolate reductase\nPolymyxin: membrane'],
    ['Mechanisms of resistance', 'Enzymatic inactivation (β-lactamase, aminoglycoside-modifying enzymes), target change (PBP2a in MRSA, D-Ala-D-Lac in VRE), efflux pumps, reduced permeability (porin loss), bypass pathways.'],
    ['How resistance spreads', 'Mutation (vertical) and horizontal transfer via plasmids (R factors), transposons, integrons; conjugation, transformation, transduction.'],
    ['MIC and MBC', 'MIC: lowest concentration that stops visible growth. MBC: lowest that kills ≥ 99.9%. Bactericidal if MBC/MIC ≤ 4.'],
    ['Bacteriostatic vs bactericidal examples', 'Static: tetracycline, chloramphenicol, macrolides, sulfonamides\nCidal: β-lactams, aminoglycosides, quinolones, vancomycin']
  ];
  D['bio-two-component-systems-quorum-sensing'] = [
    ['Two-component system', 'Sensor histidine kinase autophosphorylates on His when it senses a signal, then transfers phosphate to an Asp on the response regulator, which usually controls transcription. E.g. EnvZ–OmpR (osmolarity), PhoR–PhoB, chemotaxis CheA–CheY.'],
    ['Quorum sensing', 'Cell-density signalling with small diffusible autoinducers; at a threshold concentration, genes switch on together (bioluminescence, virulence, biofilm).'],
    ['Autoinducers in Gram − vs Gram +', 'Gram −: acyl-homoserine lactones (AHL; LuxI makes, LuxR senses), e.g. Vibrio fischeri\nGram +: oligopeptides via two-component systems (Staphylococcus agr)\nAI-2 (furanosyl borate, LuxS): interspecies'],
    ['Quorum quenching', 'Blocking quorum sensing (lactonases, acylases, signal analogues) to reduce virulence without killing.']
  ];
  D['bio-viruses-structure-classification'] = [
    ['Baltimore classification', 'I dsDNA, II ssDNA, III dsRNA, IV (+)ssRNA, V (−)ssRNA, VI ssRNA-RT (retroviruses), VII dsDNA-RT (hepadnaviruses, HBV).'],
    ['Capsid symmetry', 'Helical (TMV), icosahedral (adenovirus, 20 faces, 12 vertices), complex (T4 phage, poxvirus).'],
    ['Lytic vs lysogenic cycle', 'Lytic: replicate and burst the host (T4).\nLysogenic: genome integrates as prophage (λ via att sites, integrase); induced to lytic by DNA damage (SOS, cI cleaved).'],
    ['Phage λ switch', 'cI (repressor) high ⇒ lysogeny; Cro high ⇒ lysis. cII stabilised in poor conditions favours lysogeny.'],
    ['Retrovirus replication', 'RNA ⇒ cDNA by reverse transcriptase ⇒ integrase inserts provirus ⇒ host RNA Pol II transcribes. Genes gag, pol, env; LTRs at both ends.'],
    ['Subviral agents', 'Viroid: naked circular ssRNA, no protein (potato spindle tuber)\nPrion: misfolded protein, PrP^{Sc} (CJD, mad cow)\nSatellite virus: needs a helper virus'],
    ['Plaque assay', 'Titre (PFU/mL) = plaques ÷ (dilution × volume). MOI = virus particles ÷ cells.']
  ];
  // ---------------- Immunology ----------------
  D['bio-lymphoid-organs'] = [
    ['Primary vs secondary lymphoid organs', 'Primary (lymphocytes develop): bone marrow (B cells), thymus (T cells); bursa of Fabricius in birds.\nSecondary (immune responses start): lymph nodes, spleen, MALT (Peyer’s patches, tonsils).'],
    ['Lymph node zones', 'Cortex: B-cell follicles (germinal centres in secondary follicles)\nParacortex: T cells, dendritic cells\nMedulla: plasma cells, macrophages'],
    ['Spleen structure', 'Red pulp: removes old RBCs. White pulp: lymphocytes; PALS (T cells) and follicles (B cells). Filters blood antigens.'],
    ['Thymus regions', 'Cortex: immature thymocytes, positive selection. Medulla: negative selection (AIRE), Hassall’s corpuscles.'],
    ['M cells', 'Cells over Peyer’s patches that carry antigens from the gut lumen to underlying immune cells.']
  ];
  D['bio-innate-immunity-inflammation'] = [
    ['Features of innate immunity', 'Present from birth, fast (hours), not antigen-specific, no memory. Barriers, phagocytes, NK cells, complement, PRRs.'],
    ['Pattern recognition receptors', 'TLRs, NOD-like, RIG-I-like, C-type lectins. Recognise PAMPs (e.g. TLR4: LPS, TLR3: dsRNA, TLR5: flagellin, TLR9: CpG DNA, TLR2: lipoproteins).'],
    ['Signs and mediators of inflammation', 'Rubor, calor, tumor, dolor, functio laesa (redness, heat, swelling, pain, loss of function). Mediators: histamine, prostaglandins, bradykinin, IL-1, TNF-α, IL-6.'],
    ['Leukocyte extravasation steps', 'Rolling (selectins) ⇒ activation (chemokines) ⇒ firm adhesion (integrins–ICAM) ⇒ transmigration (diapedesis).'],
    ['NK cells', 'Kill cells that lack MHC I ("missing self") and antibody-coated cells (ADCC via CD16). Use perforin and granzymes.'],
    ['Acute-phase proteins', 'C-reactive protein, serum amyloid A, fibrinogen, mannose-binding lectin. Made by liver in response to IL-6.']
  ];
  D['bio-cytokines-chemokines'] = [
    ['Key cytokines and their main jobs', 'IL-1, TNF-α, IL-6: inflammation, fever\nIL-2: T-cell growth\nIL-4: Th2, IgE switch\nIL-5: eosinophils, IgA\nIL-10, TGF-β: suppression\nIFN-γ: macrophage activation, Th1\nIL-12: drives Th1\nIL-17: neutrophils (Th17)'],
    ['Type I vs type II interferon', 'Type I (IFN-α, IFN-β): antiviral, made by infected cells and pDCs\nType II (IFN-γ): T cells and NK cells, activates macrophages'],
    ['Properties of cytokines', 'Pleiotropy, redundancy, synergy, antagonism. Act autocrine, paracrine or endocrine.'],
    ['Chemokines', 'Small chemotactic cytokines bound by G-protein-coupled receptors. Families CC, CXC (IL-8 = CXCL8 attracts neutrophils), C, CX3C. CCR5 and CXCR4 are HIV co-receptors.'],
    ['Th1, Th2, Th17, Treg drivers and products', 'Th1: IL-12 ⇒ IFN-γ\nTh2: IL-4 ⇒ IL-4, IL-5, IL-13\nTh17: IL-6 + TGF-β ⇒ IL-17\nTreg: TGF-β (+IL-2) ⇒ IL-10, TGF-β; marker FoxP3']
  ];
  D['bio-complement-system'] = [
    ['Three complement pathways and their triggers', 'Classical: antibody–antigen complex (C1q binds IgM or IgG)\nLectin: mannose-binding lectin on microbes\nAlternative: spontaneous C3 hydrolysis on surfaces'],
    ['C3 convertases', 'Classical/lectin: C4b2a (written C4b2b in newer books)\nAlternative: C3bBb (stabilised by properdin)'],
    ['Membrane attack complex', 'C5b, C6, C7, C8 and many C9 make a pore that lyses cells (key against Neisseria).'],
    ['Anaphylatoxins and opsonins', 'Anaphylatoxins: C3a, C4a, C5a (C5a also chemotactic)\nMain opsonin: C3b'],
    ['Antibody classes that activate complement best', 'IgM (pentamer, most efficient) > IgG3 > IgG1 > IgG2. IgG4, IgA, IgE do not activate the classical pathway.'],
    ['Complement regulators', 'C1 inhibitor, DAF (CD55), CD59 (protectin, blocks MAC), factor H, factor I, MCP (CD46).']
  ];
  D['bio-cellular-humoral-responses'] = [
    ['Humoral vs cell-mediated immunity', 'Humoral: B cells and antibodies, fight extracellular pathogens and toxins.\nCell-mediated: T cells (CD8 CTLs, CD4 helpers activating macrophages), fight intracellular pathogens.'],
    ['Primary vs secondary antibody response', 'Primary: lag 7–10 days, mainly IgM, lower and shorter.\nSecondary: lag 1–3 days, mainly IgG, higher titre, higher affinity (memory, affinity maturation).'],
    ['Signals needed to activate a naive T cell', 'Signal 1: TCR + peptide–MHC; signal 2: co-stimulation CD28 with B7 (CD80/86); signal 3: cytokines. Signal 1 alone ⇒ anergy.'],
    ['How CTLs kill', 'Perforin and granzymes (apoptosis via caspases), and Fas ligand–Fas.'],
    ['T-dependent vs T-independent antigens', 'TD (proteins): need T-cell help, class switch, memory.\nTI (polysaccharides, LPS): no T help, mostly IgM, little memory.'],
    ['Germinal centre events', 'Somatic hypermutation (AID), affinity maturation, class switching, memory B and plasma cell formation.']
  ];
  D['bio-antibody-structure-diversity'] = [
    ['Basic antibody structure', '2 heavy + 2 light chains (κ or λ), disulfide-linked. Fab (antigen binding, V + C domains), Fc (effector). Hinge in IgG, IgA, IgD. Each V has 3 CDRs (hypervariable).'],
    ['Papain vs pepsin digestion', 'Papain: 2 Fab + 1 Fc.\nPepsin: one F(ab′)_{2} + small Fc pieces.'],
    ['Five antibody classes', 'IgG: monomer, crosses placenta, most in serum, 4 subclasses\nIgM: pentamer (J chain), first made\nIgA: dimer in secretions (secretory component)\nIgE: allergy, mast cells, parasites\nIgD: naive B-cell receptor'],
    ['Sources of antibody diversity', 'V(D)J recombination (RAG1/2), junctional diversity (P and N nucleotides by TdT), combinatorial H + L pairing, somatic hypermutation.'],
    ['Gene segments of heavy and light chains', 'Heavy chain: V, D, J (D–J joins first, then V–DJ).\nLight chain: V and J only.\n12/23 spacer rule for RSS.'],
    ['Isotype, allotype, idiotype', 'Isotype: class difference within a species (constant region)\nAllotype: allelic differences between individuals\nIdiotype: unique variable-region determinants of one antibody'],
    ['Class switching', 'Switch recombination at switch regions, needs AID; changes constant region (e.g. IgM ⇒ IgG/IgE/IgA), keeps the same variable region.']
  ];
  D['bio-polyclonal-monoclonal-antibodies'] = [
    ['Polyclonal vs monoclonal antibodies', 'Polyclonal: from many B-cell clones, bind many epitopes, made in animals, batch variation.\nMonoclonal: one clone, one epitope, uniform, made by hybridoma or recombinant methods.'],
    ['Who made the first monoclonal antibodies', 'Köhler and Milstein (1975), hybridoma technology; Nobel 1984.'],
    ['Naming of therapeutic mAbs', '-omab mouse, -ximab chimeric, -zumab humanised, -umab fully human (e.g. rituximab, trastuzumab, adalimumab).'],
    ['Uses of monoclonal antibodies', 'Diagnostics (pregnancy tests, ELISA), imaging, therapy (cancer, autoimmune), affinity purification, flow cytometry.'],
    ['Ways to make human or humanised antibodies', 'CDR grafting, phage display libraries, transgenic mice with human Ig genes.']
  ];
  D['bio-t-b-cell-development'] = [
    ['Stages of T-cell development in thymus', 'Double negative (CD4⁻CD8⁻) ⇒ double positive (CD4⁺CD8⁺) ⇒ single positive CD4 or CD8.'],
    ['Positive vs negative selection', 'Positive (cortex): TCR must bind self-MHC weakly, else death by neglect (MHC restriction).\nNegative (medulla): strong binding to self-peptide–MHC ⇒ deleted (central tolerance; AIRE shows tissue antigens).'],
    ['B-cell development stages', 'Pro-B (heavy-chain rearrangement) ⇒ pre-B (pre-BCR with surrogate light chain) ⇒ immature B (IgM) ⇒ mature naive B (IgM + IgD) in bone marrow.'],
    ['Markers of B and T cells', 'T: CD3 (all), CD4 (helper), CD8 (cytotoxic)\nB: CD19, CD20, CD21 (CR2, EBV receptor), surface Ig'],
    ['αβ vs γδ T cells', 'αβ: most T cells, see peptide–MHC. γδ: fewer, in epithelia, recognise non-peptide antigens without classic MHC.']
  ];
  D['bio-immunological-memory'] = [
    ['Basis of immunological memory', 'Long-lived memory B and T cells that respond faster and stronger on re-exposure; also long-lived plasma cells in bone marrow.'],
    ['Central vs effector memory T cells', 'Central (T_{CM}): CCR7⁺, CD62L⁺, in lymph nodes, proliferate.\nEffector (T_{EM}): CCR7⁻, in tissues, act fast.'],
    ['Memory marker on human T cells', 'CD45RO (memory) vs CD45RA (naive).'],
    ['Why booster doses work', 'Secondary response: faster, larger, more IgG of higher affinity from memory cells.']
  ];
  D['bio-mhc-antigen-presentation'] = [
    ['MHC class I vs class II', 'Class I: all nucleated cells; α chain + β2-microglobulin; presents 8–10-aa peptides to CD8 T cells.\nClass II: APCs (DC, macrophage, B cell); α + β chains; presents 13–25-aa peptides to CD4 T cells.'],
    ['Endogenous (class I) pathway', 'Cytosolic proteins ⇒ proteasome ⇒ TAP carries peptides into ER ⇒ loaded on MHC I (tapasin, calreticulin) ⇒ surface.'],
    ['Exogenous (class II) pathway', 'Endocytosed antigen ⇒ endosome/lysosome degradation ⇒ MHC II made in ER with invariant chain (Ii) ⇒ CLIP left in groove ⇒ HLA-DM swaps CLIP for peptide ⇒ surface.'],
    ['Cross-presentation', 'Dendritic cells put external antigens on MHC I to prime CD8 T cells (key for viruses and tumours).'],
    ['Human MHC (HLA) genes', 'Class I: HLA-A, B, C. Class II: HLA-DP, DQ, DR. On chromosome 6; very polymorphic, codominant. Mouse: H-2 on chromosome 17.'],
    ['Non-classical antigen presentation', 'CD1 presents lipid antigens to NKT cells; MHC class Ib (HLA-E, G).']
  ];
  D['bio-tolerance-immune-regulation'] = [
    ['Central vs peripheral tolerance', 'Central: deletion of self-reactive cells in thymus and bone marrow (B cells also do receptor editing).\nPeripheral: anergy, Tregs, deletion (Fas), ignorance.'],
    ['Regulatory T cells', 'CD4⁺CD25⁺FoxP3⁺. Suppress via IL-10, TGF-β, CTLA-4. FoxP3 loss ⇒ IPEX syndrome.'],
    ['Inhibitory receptors on T cells', 'CTLA-4 (binds B7, stronger than CD28) and PD-1 (binds PD-L1). Blocking them is checkpoint immunotherapy (ipilimumab, nivolumab).'],
    ['Oral tolerance', 'Antigen fed by mouth produces systemic unresponsiveness (anergy or Tregs).']
  ];
  D['bio-hypersensitivity'] = [
    ['Gell and Coombs types', 'I: IgE, mast cells, immediate (asthma, hay fever, anaphylaxis)\nII: IgG/IgM against cell surface (transfusion reaction, Rh disease)\nIII: immune complexes (serum sickness, Arthus, SLE)\nIV: T-cell mediated, delayed 48–72 h (tuberculin test, contact dermatitis)'],
    ['Mediators in type I hypersensitivity', 'Primary: histamine, proteases, heparin. Secondary: leukotrienes, prostaglandins, PAF, cytokines.'],
    ['Erythroblastosis fetalis', 'Type II: Rh⁻ mother with Rh⁺ fetus; anti-RhD IgG crosses placenta in later pregnancy. Prevented by anti-D (RhoGAM).'],
    ['Tests for hypersensitivity', 'Type I: skin prick, serum IgE (RAST)\nType IV: Mantoux tuberculin test, patch test']
  ];
  D['bio-autoimmunity-immunodeficiency'] = [
    ['Organ-specific vs systemic autoimmune diseases', 'Organ-specific: type 1 diabetes (β cells), Hashimoto’s, Graves’ (TSH-receptor stimulating Ab), myasthenia gravis (anti-AChR).\nSystemic: SLE (anti-dsDNA), rheumatoid arthritis (rheumatoid factor, anti-CCP).'],
    ['Mechanisms of autoimmunity', 'Molecular mimicry (rheumatic fever), release of hidden antigens, bystander activation, HLA links (HLA-B27: ankylosing spondylitis), failure of Tregs.'],
    ['Primary immunodeficiencies', 'SCID: no T and B (ADA deficiency, γc chain)\nDiGeorge: no thymus, T-cell deficit\nBruton’s XLA: BTK defect, no B cells\nChronic granulomatous disease: NADPH oxidase defect\nHyper-IgM: CD40L defect'],
    ['HIV and AIDS', 'Retrovirus infecting CD4 T cells (CD4 + CCR5/CXCR4). AIDS when CD4 count < 200/µL. Treated by antiretrovirals (RT, protease, integrase inhibitors).']
  ];
  D['bio-graft-vs-host-disease'] = [
    ['Types of grafts', 'Autograft (self), isograft (identical twin), allograft (same species), xenograft (other species).'],
    ['Graft rejection types', 'Hyperacute: minutes, preformed antibodies (ABO)\nAcute: days–weeks, T cells\nChronic: months–years, vascular damage'],
    ['Graft-versus-host disease', 'Donor T cells in a bone-marrow transplant attack the immunosuppressed recipient (skin, gut, liver). Needs immunocompetent graft + incompetent host + HLA mismatch.'],
    ['Immunosuppressive drugs', 'Cyclosporine, tacrolimus (calcineurin inhibitors, block IL-2), rapamycin (mTOR), corticosteroids, mycophenolate.']
  ];
  D['bio-vaccines-immunisation'] = [
    ['Types of vaccines with examples', 'Live attenuated: BCG, MMR, oral polio (Sabin)\nInactivated: injectable polio (Salk), rabies\nToxoid: tetanus, diphtheria\nSubunit/recombinant: hepatitis B (HBsAg in yeast), HPV (VLP)\nConjugate: Hib, pneumococcal\nmRNA and viral vector: COVID-19'],
    ['Active vs passive immunity', 'Active: own immune response (infection or vaccine), slow, long memory.\nPassive: ready-made antibodies (maternal IgG, antiserum), immediate, short.'],
    ['Adjuvants', 'Boost the response to an antigen: alum (most common), MF59, AS04, Freund’s (animal use only).'],
    ['Why conjugate vaccines work in infants', 'Polysaccharide is T-independent; linking it to a protein carrier makes it T-dependent ⇒ IgG and memory.'],
    ['Herd immunity threshold', '1 − 1/R_{0}']
  ];
})(self.DECK = self.DECK || {});
