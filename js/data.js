/* GATE 2027 Biotechnology (BT) syllabus, split into trackable topics.
   Source: official GATE 2027 BT syllabus (IIT Madras), six sections, plus General Aptitude.
   Each topic: [name, keywords used by the log parser, fallback high-weight flag (1/0)].
   PYQ (below) holds how many BT questions each topic got in past GATE BT papers; it is generated
   by tools/pyq_map.py. Topics asked HIGH_MIN+ times are flagged "High weight"; she can change it. */
(function (root) {
  var RAW = [
    ['math', 'Engineering Mathematics', 'Engineering Maths', [
      ['Linear Algebra', [
        ['Matrices & determinants', 'matrix matrices determinant', 1],
        ['Systems of linear equations', 'linear equations rank', 0],
        ['Eigenvalues & eigenvectors', 'eigen eigenvalue eigenvector', 1]
      ]],
      ['Calculus', [
        ['Limits, continuity & differentiability', 'limit limits continuity differentiability', 0],
        ['Partial derivatives & optimisation', 'partial derivative maxima minima optimization optimisation', 0],
        ['Sequences & series', 'sequence series convergence', 0],
        ['Gradient, divergence & curl', 'gradient divergence curl vector calculus', 0]
      ]],
      ['Differential Equations', [
        ['First-order ODEs', 'first order ode differential', 1],
        ['Higher-order linear ODEs', 'higher order ode', 0],
        ['Cauchy & Euler equations', 'cauchy euler', 0],
        ['Laplace transforms', 'laplace', 0]
      ]],
      ['Probability & Statistics', [
        ['Mean, median, mode & spread', 'mean median mode variance standard deviation', 0],
        ['Random variables', 'random variable', 0],
        ['Binomial, Poisson & normal', 'binomial poisson normal distribution probability', 1],
        ['Correlation & regression', 'correlation regression', 0],
        ['Bayesian statistics', 'bayes bayesian', 0]
      ]],
      ['Numerical Methods', [
        ['Solving equations numerically', 'newton raphson bisection numerical', 0],
        ['Trapezoidal & Simpson’s rules', 'trapezoidal simpson integration', 1],
        ['Single-step ODE methods', 'euler method runge kutta', 0]
      ]]
    ]],
    ['bio', 'General Biology', 'General Biology', [
      ['Biochemistry', [
        ['Biomolecules: structure & function', 'biomolecule biomolecules protein carbohydrate lipid', 1],
        ['Membranes, channels & pumps', 'membrane membranes channel pump transport', 0],
        ['Molecular motors & action potential', 'motor motors action potential', 0],
        ['Metabolic regulation', 'metabolism metabolic regulation', 0],
        ['Glycolysis & TCA cycle', 'glycolysis tca krebs citric', 1],
        ['Fatty acid oxidation', 'fatty acid beta oxidation', 0],
        ['Photosynthesis & respiration (ETC)', 'photosynthesis respiration etc electron transport', 0],
        ['Enzyme classification & regulation', 'enzyme classification allosteric', 0],
        ['Enzyme kinetics (Michaelis–Menten)', 'enzyme kinetics michaelis menten km vmax lineweaver', 1],
        ['Enzyme inhibition', 'inhibition inhibitor competitive uncompetitive', 1]
      ]],
      ['Microbiology', [
        ['History of microbiology', 'history microbiology', 0],
        ['Bacterial classification & diversity', 'bacterial classification diversity taxonomy', 0],
        ['Cell wall, Gram +/− & archaea', 'cell wall gram archaea', 0],
        ['Microbial techniques', 'staining culture technique', 0],
        ['Microbial growth & nutrition', 'microbial growth nutrition growth curve', 1],
        ['lac, trp & ara operons', 'operon operons lac trp ara', 1],
        ['Nitrogen fixation', 'nitrogen fixation nitrogenase', 0],
        ['Host–pathogen interaction & disease', 'pathogen host disease infection', 0],
        ['Antibiotics & resistance', 'antibiotic antibiotics resistance', 0],
        ['Two-component systems & quorum sensing', 'two component quorum sensing communication', 0],
        ['Viruses: structure & classification', 'virus viruses viral', 0]
      ]],
      ['Immunology', [
        ['Lymphoid organs', 'lymphoid organs thymus spleen', 0],
        ['Innate immunity & inflammation', 'innate inflammation', 0],
        ['Cytokines & chemokines', 'cytokine cytokines chemokine', 0],
        ['Complement system', 'complement', 0],
        ['Cellular & humoral responses', 'cellular humoral effector', 0],
        ['Antibody structure & diversity', 'antibody antibodies immunoglobulin diversity', 1],
        ['Polyclonal & monoclonal antibodies', 'monoclonal polyclonal', 1],
        ['T & B cell development', 't cell b cell development', 0],
        ['Immunological memory', 'memory', 0],
        ['MHC & antigen presentation', 'mhc antigen presentation processing', 1],
        ['Tolerance & immune regulation', 'tolerance regulation', 0],
        ['Hypersensitivity', 'hypersensitivity allergy', 0],
        ['Autoimmunity & immunodeficiency', 'autoimmunity autoimmune immunodeficiency', 0],
        ['Graft vs host disease', 'graft gvhd transplant', 0],
        ['Vaccines & immunisation', 'vaccine vaccines immunization immunisation', 0]
      ]]
    ]],
    ['gen', 'Genetics, Cellular & Molecular Biology', 'Genetics, Cell & Mol Bio', [
      ['Genetics & Evolution', [
        ['Mendelian inheritance', 'mendel mendelian inheritance', 1],
        ['Gene interaction & complementation', 'gene interaction epistasis complementation', 0],
        ['Linkage, recombination & mapping', 'linkage recombination mapping map', 1],
        ['Extrachromosomal inheritance', 'extrachromosomal cytoplasmic maternal', 0],
        ['Bacterial genetics & mapping', 'bacterial genetics transformation transduction conjugation', 1],
        ['Horizontal gene transfer & transposons', 'horizontal transfer transposon transposons', 0],
        ['Chromosomal variation', 'chromosomal variation aneuploidy polyploidy', 0],
        ['Sex determination', 'sex determination', 0],
        ['Genetic disorders', 'genetic disorders disease', 0],
        ['Population genetics', 'population genetics hardy weinberg', 1],
        ['Epigenetics', 'epigenetics methylation', 0],
        ['Selection, evolution & drift', 'selection evolution drift neutral adaptive', 0],
        ['Speciation', 'speciation', 0]
      ]],
      ['Cell Biology', [
        ['Eukaryotic cell structure', 'eukaryotic cell organelle', 0],
        ['Cell cycle & growth control', 'cell cycle mitosis meiosis checkpoint', 1],
        ['Cell signalling & signal transduction', 'signalling signaling signal transduction', 1],
        ['Post-translational modifications', 'post translational ptm modification', 0],
        ['Protein trafficking', 'protein trafficking sorting', 0],
        ['Cell death & autophagy', 'apoptosis cell death autophagy', 0],
        ['Extracellular matrix', 'extracellular matrix ecm', 0]
      ]],
      ['Molecular Biology', [
        ['Gene & chromosome structure', 'gene chromosome structure chromatin', 0],
        ['Mutations & mutagenesis', 'mutation mutations mutagenesis', 0],
        ['Regulation of gene expression', 'gene expression regulation', 1],
        ['DNA replication', 'replication', 1],
        ['Transcription & splicing', 'transcription splicing', 1],
        ['Translation', 'translation ribosome', 1],
        ['Non-coding RNA, miRNA & RNAi', 'non coding rna mirna rnai interference', 0],
        ['DNA damage & repair', 'dna damage repair', 0]
      ]]
    ]],
    ['eng', 'Fundamentals of Biological Engineering', 'Bio Engineering', [
      ['Bioreaction Engineering', [
        ['Reaction kinetics (zero & first order)', 'reaction kinetics zero order first order rate', 1],
        ['Enzyme kinetics in reactors', 'enzyme reactor kinetics', 0],
        ['Ideal reactors: batch, CSTR, PFR', 'batch cstr pfr plug flow mixed flow reactor reactors', 1],
        ['Immobilised enzymes & diffusion (Thiele, Damköhler)', 'immobilised immobilized thiele damkohler effectiveness factor diffusion', 1],
        ['Cell growth, substrate & product kinetics', 'monod growth kinetics substrate product yield', 1],
        ['Structured & unstructured models', 'structured unstructured models', 0],
        ['Batch, fed-batch & continuous operation', 'fed batch continuous chemostat', 1],
        ['Reactor design & scale-up', 'reactor design scale up scaleup bioreactor', 0]
      ]],
      ['Upstream & Downstream Processing', [
        ['Media formulation', 'media formulation medium', 0],
        ['Sterilisation of air & media', 'sterilisation sterilization', 1],
        ['Membrane filtration & ultrafiltration', 'membrane filtration ultrafiltration', 0],
        ['Centrifugation', 'centrifugation centrifuge ultracentrifugation', 0],
        ['Cell disruption', 'cell disruption lysis', 0],
        ['Chromatography (IEX, gel, HIC, affinity, HPLC)', 'chromatography hplc fplc gc affinity ion exchange gel filtration', 1],
        ['Extraction, adsorption & drying', 'extraction adsorption drying', 0],
        ['Measurement devices & valves', 'measurement devices valves sensors', 0],
        ['First & second order systems', 'first order system second order system dynamics', 0],
        ['Feedback & feedforward control', 'feedback feedforward control', 0],
        ['PID controllers & tuning', 'pid controller controllers tuning', 0]
      ]]
    ]],
    ['pam', 'Plant, Animal & Microbial Biotechnology', 'Plant, Animal & Microbial', [
      ['Plant Biotechnology', [
        ['Totipotency & regeneration', 'totipotency organogenesis regeneration', 0],
        ['Growth regulators & elicitors', 'growth regulators hormones elicitors auxin cytokinin', 1],
        ['Tissue & cell suspension culture', 'tissue culture suspension culture callus', 1],
        ['Secondary metabolites & hairy roots', 'secondary metabolites hairy root', 0],
        ['Artificial seeds & somaclonal variation', 'artificial seed somaclonal', 0],
        ['Protoplast fusion, hybrids & cybrids', 'protoplast fusion cybrid somatic hybrid', 0],
        ['Plant transgenics & markers', 'transgenic agrobacterium markers reporter', 1],
        ['Plastid transformation', 'plastid chloroplast transformation', 0]
      ]],
      ['Animal Biotechnology', [
        ['Animal cell culture media & conditions', 'animal cell culture media', 1],
        ['Cell & tissue preservation', 'preservation cryopreservation', 0],
        ['Anchorage-dependent culture & kinetics', 'anchorage dependent independent', 0],
        ['Micro & macrocarrier culture', 'microcarrier macrocarrier', 0],
        ['Hybridoma technology', 'hybridoma', 1],
        ['Stem cells', 'stem cell cells', 0],
        ['Animal cloning', 'cloning dolly nuclear transfer', 0],
        ['Transgenic, knockout & knock-in animals', 'knockout knock in transgenic animals', 0]
      ]],
      ['Microbial Biotechnology', [
        ['Biomass & metabolite production', 'biofuel bioplastic biomass metabolite production', 0],
        ['Recombinant protein production at scale', 'large scale recombinant protein purification', 0],
        ['Clinical, food & industrial microbiology', 'clinical food industrial microbiology', 0],
        ['Screening for new products', 'screening', 0]
      ]]
    ]],
    ['rdna', 'Recombinant DNA Technology & Tools', 'rDNA & Tools', [
      ['Recombinant DNA Technology', [
        ['Restriction & modification enzymes', 'restriction enzyme enzymes ligase modification', 1],
        ['Cloning vectors (plasmid, phage, cosmid, BAC, YAC, Ti)', 'vector vectors plasmid phage cosmid bac yac ti', 1],
        ['Expression vectors', 'expression vector', 0],
        ['cDNA & genomic libraries', 'cdna genomic library libraries', 1],
        ['Gene isolation & cloning', 'gene isolation cloning', 0],
        ['Recombinant protein strategies', 'recombinant protein expression strategy', 0],
        ['Transposon & recombination cloning, gene targeting', 'gene targeting recombination cloning gateway', 0]
      ]],
      ['Molecular Tools', [
        ['PCR', 'pcr qpcr rt-pcr polymerase chain reaction', 1],
        ['DNA/RNA labelling', 'labelling labeling probe', 0],
        ['Sanger & next-gen sequencing', 'sequencing sanger ngs next generation', 1],
        ['Southern & northern blotting', 'southern northern blot blotting', 1],
        ['In situ hybridisation', 'in situ hybridisation hybridization fish', 0],
        ['DNA fingerprinting, RAPD & RFLP', 'fingerprinting rapd rflp', 0],
        ['Site-directed mutagenesis', 'site directed mutagenesis', 0],
        ['CRISPR-Cas', 'crispr cas9 cas', 1],
        ['Biosensors', 'biosensor biosensors', 0],
        ['DNA–protein & protein–protein interaction methods', 'interaction yeast two hybrid emsa pull down', 0],
        ['Genomics & proteomics', 'genomics proteomics', 0]
      ]],
      ['Analytical Tools', [
        ['Microscopy (light, EM, fluorescence, confocal)', 'microscopy microscope confocal electron', 0],
        ['Spectroscopy (UV-Vis, CD, IR, MS, NMR)', 'spectroscopy uv vis cd ir ftir mass spectrometry nmr', 1],
        ['Electrophoresis', 'electrophoresis sds page agarose', 1],
        ['Microarrays', 'microarray microarrays', 0],
        ['Enzymatic assays', 'enzymatic assay assays', 0],
        ['Immunoassays (ELISA, RIA, IHC)', 'elisa ria immunoassay immunohistochemistry', 1],
        ['Immunoblotting', 'immunoblot western blot', 0],
        ['Flow cytometry', 'flow cytometry facs', 0],
        ['Whole-genome & ChIP sequencing', 'chip seq whole genome', 0]
      ]],
      ['Computational Tools', [
        ['Bioinformatics databases & search', 'database databases blast search ncbi', 1],
        ['Sequence alignment & scoring matrices', 'alignment pam blosum scoring matrix', 1],
        ['Phylogenetics', 'phylogeny phylogenetic tree', 0],
        ['Genomics, proteomics & metabolomics analysis', 'omics metabolomics analysis', 0],
        ['Gene prediction & annotation', 'gene prediction annotation', 0],
        ['Protein structure prediction', 'structure prediction secondary 3d homology', 0],
        ['Metagenomics', 'metagenomics', 0],
        ['Metabolic engineering & systems biology', 'metabolic engineering systems biology', 0]
      ]]
    ]],
    ['ga', 'General Aptitude', 'Aptitude', [
      ['Verbal', [
        ['Grammar & vocabulary', 'grammar vocabulary english', 1],
        ['Reading comprehension & sequencing', 'reading comprehension rc sequencing', 0]
      ]],
      ['Quantitative', [
        ['Data interpretation', 'data interpretation di graphs tables', 1],
        ['Numerical computation & estimation', 'numerical computation estimation percentage ratio', 1],
        ['Mensuration & geometry', 'mensuration geometry area volume', 0],
        ['Aptitude: statistics & probability', 'aptitude', 0]
      ]],
      ['Analytical & Spatial', [
        ['Deduction & induction', 'deduction induction logical reasoning', 0],
        ['Analogy & numerical relations', 'analogy numerical relations', 0],
        ['Spatial: rotation, folding & patterns', 'spatial rotation paper folding pattern', 0]
      ]]
    ]]
  ];

  /* PYQ:START (generated by tools/pyq_map.py, do not edit by hand) */
  var PYQ = {"years":[2012,2013,2014,2016,2018,2019,2021,2022,2023,2024,2025,2026],"total":660,"topics":{"bio-biomolecules-structure-function":{"n":27,"y":[2012,2013,2014,2016,2018,2019,2022,2023,2024,2025,2026],"q":[[2026,23,16,1,null],[2026,39,25,2,null],[2025,18,13,1,20],[2025,56,34,2,61],[2024,24,13,1,30],[2023,52,26,2,37],[2023,55,27,2,38],[2023,56,28,2,39],[2023,65,29,2,44],[2022,42,29,1,43],[2019,26,8,16,null],[2019,37,10,17,null],[2018,9,6,18,null],[2018,31,10,19,null],[2018,55,17,20,null],[2016,10,7,17,null],[2014,16,10,20,null],[2014,17,10,20,null],[2014,18,11,20,null],[2014,38,15,20,null],[2014,52,18,20,null],[2014,55,18,20,null],[2013,1,6,17,null],[2013,48,13,17,null],[2013,49,13,17,null],[2012,24,6,16,null],[2012,30,6,16,null]]},"eng-cell-growth-substrate-product-kinetics":{"n":25,"y":[2012,2013,2014,2016,2018,2019,2021,2022,2024,2025,2026],"q":[[2026,55,33,2,null],[2026,63,35,2,null],[2025,28,18,1,31],[2024,34,17,2,40],[2024,52,28,2,58],[2024,58,29,2,64],[2022,28,20,1,29],[2022,33,21,1,33],[2022,65,42,2,69],[2021,26,15,27,33],[2021,46,22,28,50],[2021,51,23,28,54],[2021,55,24,28,58],[2019,15,6,16,null],[2019,17,6,16,null],[2019,51,12,17,null],[2018,48,15,20,null],[2018,49,15,20,null],[2016,46,14,18,null],[2014,6,9,20,null],[2014,8,9,20,null],[2014,31,14,20,null],[2013,25,8,17,null],[2013,46,13,17,null],[2012,29,6,16,null]]},"eng-batch-fed-batch-continuous-operation":{"n":17,"y":[2012,2013,2016,2018,2019,2021,2022,2023,2024,2025,2026],"q":[[2026,56,33,2,null],[2026,61,34,2,null],[2025,62,35,2,66],[2024,53,28,2,59],[2024,60,30,2,65],[2023,53,27,2,37],[2022,58,38,2,59],[2021,42,21,28,47],[2019,43,11,17,null],[2019,52,12,17,null],[2018,47,15,20,null],[2018,50,16,20,null],[2016,17,8,17,null],[2016,47,14,18,null],[2013,22,8,17,null],[2013,47,13,17,null],[2012,55,12,16,null]]},"gen-mendelian-inheritance":{"n":15,"y":[2012,2013,2014,2016,2018,2019,2021,2022,2023,2024,2025,2026],"q":[[2026,64,35,2,null],[2025,30,19,1,32],[2025,53,32,2,58],[2024,16,10,1,22],[2023,30,17,1,24],[2022,27,20,1,28],[2021,39,21,28,45],[2019,30,8,16,null],[2019,47,11,17,null],[2018,38,13,20,null],[2016,33,10,17,null],[2016,34,10,17,null],[2014,53,18,20,null],[2013,19,7,17,null],[2012,4,3,16,null]]},"rdna-spectroscopy-uv-vis-cd-ir-ms-nmr":{"n":15,"y":[2012,2016,2018,2019,2021,2022,2023,2024,2025],"q":[[2025,24,16,1,26],[2025,60,35,2,64],[2025,64,36,2,69],[2024,41,23,2,48],[2023,57,28,2,39],[2022,45,31,2,46],[2021,34,19,28,41],[2021,38,20,28,44],[2021,53,24,28,56],[2019,32,9,16,null],[2018,12,6,18,null],[2018,23,8,19,null],[2016,13,7,17,null],[2016,43,13,18,null],[2012,25,6,16,null]]},"eng-chromatography-iex-gel-hic-affinity-hplc":{"n":14,"y":[2012,2013,2014,2016,2018,2021,2022,2024,2025,2026],"q":[[2026,19,14,1,null],[2025,23,16,1,25],[2025,27,18,1,30],[2024,11,8,1,16],[2022,40,27,1,41],[2021,28,16,27,36],[2018,8,6,18,null],[2016,51,15,18,null],[2014,7,9,20,null],[2013,3,6,17,null],[2013,27,8,17,null],[2012,38,8,16,null],[2012,50,12,16,null],[2012,51,12,16,null]]},"eng-sterilisation-of-air-media":{"n":11,"y":[2012,2013,2014,2016,2018,2019,2021,2022,2024,2026],"q":[[2026,59,34,2,null],[2024,35,17,2,41],[2022,63,42,2,67],[2021,22,14,27,30],[2019,54,12,17,null],[2018,44,15,20,null],[2016,48,14,18,null],[2014,25,11,20,null],[2013,54,14,17,null],[2013,55,14,17,null],[2012,42,9,16,null]]},"eng-reactor-design-scale-up":{"n":11,"y":[2013,2014,2016,2018,2019,2021,2024,2025],"q":[[2025,44,27,2,48],[2024,56,29,2,62],[2024,61,30,2,67],[2021,45,22,28,49],[2019,55,13,17,null],[2018,13,6,19,null],[2016,20,8,17,null],[2016,21,8,17,null],[2016,49,14,18,null],[2014,11,10,20,null],[2013,23,8,17,null]]},"math-limits-continuity-differentiability":{"n":11,"y":[2013,2014,2019,2021,2022,2023,2024,2025,2026],"q":[[2026,11,10,1,null],[2025,46,28,2,50],[2024,63,30,2,68],[2023,31,18,1,25],[2022,56,37,2,57],[2021,8,9,26,19],[2021,23,14,27,30],[2019,21,6,16,null],[2014,27,12,20,null],[2014,29,12,20,null],[2013,38,11,17,null]]},"bio-enzyme-classification-regulation":{"n":10,"y":[2012,2013,2018,2021,2024,2025,2026],"q":[[2026,16,12,1,null],[2025,17,12,1,19],[2025,41,26,2,44],[2024,38,20,2,44],[2021,14,11,27,24],[2021,15,12,27,25],[2018,34,10,19,null],[2013,32,9,17,null],[2012,18,5,16,null],[2012,44,9,16,null]]},"math-binomial-poisson-normal":{"n":10,"y":[2012,2013,2014,2018,2021,2023,2024,2025],"q":[[2025,35,20,2,37],[2024,31,16,2,37],[2023,33,18,1,25],[2023,61,28,2,41],[2021,21,14,27,29],[2018,1,4,18,null],[2018,22,8,19,null],[2014,2,9,20,null],[2013,45,13,17,null],[2012,40,8,16,null]]},"rdna-restriction-modification-enzymes":{"n":10,"y":[2013,2014,2016,2018,2021,2022,2025],"q":[[2025,40,25,2,43],[2022,25,19,1,26],[2022,64,42,2,68],[2021,54,24,28,57],[2018,25,8,19,null],[2018,54,16,20,null],[2016,36,11,17,null],[2014,23,11,20,null],[2014,34,14,20,null],[2013,42,11,17,null]]},"rdna-bioinformatics-databases-search":{"n":9,"y":[2012,2014,2018,2019,2021,2025,2026],"q":[[2026,30,20,1,null],[2025,47,29,2,51],[2021,32,18,27,39],[2019,4,4,15,null],[2019,29,8,16,null],[2018,7,4,18,null],[2014,22,11,20,null],[2012,19,5,16,null],[2012,22,6,16,null]]},"rdna-phylogenetics":{"n":9,"y":[2012,2013,2016,2018,2019,2021,2022,2023],"q":[[2023,51,26,2,36],[2022,44,30,1,45],[2021,3,7,26,15],[2021,4,8,26,16],[2019,19,6,16,null],[2018,18,7,19,null],[2016,8,6,17,null],[2013,36,10,17,null],[2012,20,5,16,null]]},"bio-enzyme-kinetics-michaelis-menten":{"n":9,"y":[2012,2013,2016,2021,2022,2023,2025,2026],"q":[[2026,21,15,1,null],[2026,32,21,1,null],[2025,32,19,2,34],[2023,54,27,2,38],[2022,50,34,2,51],[2021,25,14,27,31],[2016,42,13,18,null],[2013,13,7,17,null],[2012,46,11,16,null]]},"rdna-sequence-alignment-scoring-matrices":{"n":9,"y":[2013,2014,2018,2022,2023],"q":[[2023,26,16,1,21],[2023,27,16,1,22],[2022,24,19,1,25],[2018,51,16,20,null],[2014,42,16,20,null],[2014,43,16,20,null],[2014,54,18,20,null],[2013,16,7,17,null],[2013,24,8,17,null]]},"pam-plant-transgenics-markers":{"n":9,"y":[2013,2016,2019,2021,2022,2023,2025],"q":[[2025,48,30,2,53],[2023,44,24,1,32],[2022,53,36,2,54],[2021,35,20,28,42],[2019,1,4,15,null],[2016,30,10,17,null],[2016,32,10,17,null],[2013,31,9,17,null],[2013,33,10,17,null]]},"bio-viruses-structure-classification":{"n":9,"y":[2016,2019,2021,2022,2023,2024],"q":[[2024,21,12,1,27],[2023,20,12,1,17],[2023,38,21,1,28],[2022,18,14,1,19],[2022,52,35,2,53],[2021,1,7,26,13],[2021,40,21,28,45],[2019,5,4,15,null],[2016,2,6,17,null]]},"bio-antibody-structure-diversity":{"n":8,"y":[2012,2014,2016,2018,2024,2025],"q":[[2025,15,11,1,17],[2024,18,11,1,24],[2024,26,14,1,32],[2018,32,10,19,null],[2016,11,7,17,null],[2014,41,15,20,null],[2014,46,16,20,null],[2012,3,3,16,null]]},"math-matrices-determinants":{"n":8,"y":[2012,2013,2016,2018,2019,2021,2023,2026],"q":[[2026,41,27,2,null],[2023,58,28,2,40],[2021,44,21,28,49],[2019,20,6,16,null],[2018,21,8,19,null],[2016,54,15,18,null],[2013,17,7,17,null],[2012,32,7,16,null]]},"bio-metabolic-regulation":{"n":8,"y":[2012,2014,2019,2024,2025,2026],"q":[[2026,34,21,1,null],[2026,50,32,2,null],[2025,49,30,2,54],[2025,65,36,2,70],[2024,57,29,2,63],[2019,14,5,16,null],[2014,33,14,20,null],[2012,43,9,16,null]]},"math-eigenvalues-eigenvectors":{"n":8,"y":[2013,2014,2016,2022,2024,2025,2026],"q":[[2026,12,10,1,null],[2025,63,36,2,67],[2024,62,30,2,67],[2022,12,10,1,14],[2022,39,26,1,39],[2016,23,8,17,null],[2014,1,9,20,null],[2013,20,7,17,null]]},"pam-clinical-food-industrial-microbiology":{"n":8,"y":[2013,2014,2016,2018,2021,2022,2024,2026],"q":[[2026,24,17,1,null],[2024,37,19,2,43],[2022,23,18,1,24],[2021,27,16,27,35],[2018,39,14,20,null],[2016,18,8,17,null],[2014,15,10,20,null],[2013,26,8,17,null]]},"math-first-order-odes":{"n":8,"y":[2013,2019,2022,2024,2025,2026],"q":[[2026,54,33,2,null],[2026,58,34,2,null],[2025,13,10,1,15],[2024,30,16,2,36],[2024,64,31,2,69],[2022,11,10,1,13],[2019,38,10,17,null],[2013,41,11,17,null]]},"gen-non-coding-rna-mirna-rnai":{"n":8,"y":[2016,2018,2021,2022,2023,2025],"q":[[2025,16,11,1,18],[2025,22,15,1,24],[2023,25,15,1,21],[2022,21,17,1,22],[2021,17,12,27,26],[2018,28,9,19,null],[2016,6,6,17,null],[2016,15,7,17,null]]},"gen-cell-signalling-signal-transduction":{"n":7,"y":[2012,2014,2016,2018,2021,2023],"q":[[2023,12,8,1,11],[2021,37,20,28,44],[2018,14,7,19,null],[2016,39,11,17,null],[2014,32,14,20,null],[2014,45,16,20,null],[2012,10,3,16,null]]},"bio-photosynthesis-respiration-etc":{"n":7,"y":[2012,2016,2018,2022,2025,2026],"q":[[2026,25,17,1,null],[2025,37,22,2,39],[2022,49,33,2,50],[2018,10,6,18,null],[2018,35,11,20,null],[2016,7,6,17,null],[2012,15,5,16,null]]},"pam-secondary-metabolites-hairy-roots":{"n":7,"y":[2012,2014,2016,2018,2022,2024],"q":[[2024,45,25,2,52],[2022,22,17,1,23],[2018,20,7,19,null],[2016,31,10,17,null],[2014,39,15,20,null],[2014,40,15,20,null],[2012,33,7,16,null]]},"bio-membranes-channels-pumps":{"n":7,"y":[2012,2013,2014,2019,2023,2026],"q":[[2026,28,19,1,null],[2023,50,26,2,36],[2019,46,11,17,null],[2014,50,17,20,null],[2013,12,7,17,null],[2012,48,11,16,null],[2012,49,11,16,null]]},"bio-bacterial-classification-diversity":{"n":7,"y":[2013,2014,2016,2022,2023],"q":[[2023,37,20,1,28],[2022,17,14,1,19],[2016,1,6,17,null],[2016,26,9,17,null],[2014,14,10,20,null],[2013,11,6,17,null],[2013,29,9,17,null]]},"gen-transcription-splicing":{"n":7,"y":[2013,2014,2018,2019,2021,2023],"q":[[2023,11,8,1,10],[2021,2,7,26,14],[2019,36,10,17,null],[2018,4,4,18,null],[2018,40,14,20,null],[2014,19,11,20,null],[2013,35,10,17,null]]},"math-sequences-series":{"n":7,"y":[2014,2018,2019,2021,2023,2024,2025],"q":[[2025,59,35,2,64],[2024,29,15,1,35],[2023,32,18,1,25],[2021,20,14,27,28],[2019,13,5,16,null],[2018,43,14,20,null],[2014,28,12,20,null]]},"pam-animal-cell-culture-media-conditions":{"n":7,"y":[2016,2018,2019,2022,2024],"q":[[2024,22,13,1,28],[2024,39,21,2,45],[2022,37,24,1,37],[2019,35,9,17,null],[2018,2,4,18,null],[2016,12,7,17,null],[2016,40,13,18,null]]},"gen-translation":{"n":6,"y":[2012,2014,2016,2019,2024,2026],"q":[[2026,42,28,2,null],[2024,50,27,2,56],[2019,48,11,17,null],[2016,27,9,17,null],[2014,44,16,20,null],[2012,12,5,16,null]]},"gen-gene-chromosome-structure":{"n":6,"y":[2012,2014,2023,2024,2025],"q":[[2025,31,19,2,33],[2024,27,14,1,33],[2023,15,10,1,13],[2014,36,15,20,null],[2014,48,17,20,null],[2012,26,6,16,null]]},"bio-enzyme-inhibition":{"n":6,"y":[2012,2013,2016,2018,2022,2024],"q":[[2024,44,25,2,52],[2022,19,15,1,21],[2018,53,16,20,null],[2016,14,7,17,null],[2013,34,10,17,null],[2012,28,6,16,null]]},"math-mean-median-mode-spread":{"n":6,"y":[2012,2016,2018,2019,2022,2026],"q":[[2026,31,21,1,null],[2022,55,37,2,56],[2019,22,6,16,null],[2018,16,7,19,null],[2016,22,8,17,null],[2012,45,11,16,null]]},"bio-antibiotics-resistance":{"n":6,"y":[2012,2013,2019,2021,2023,2026],"q":[[2026,20,14,1,null],[2023,42,23,1,31],[2021,36,20,28,43],[2019,3,4,15,null],[2013,30,9,17,null],[2012,47,11,16,null]]},"math-partial-derivatives-optimisation":{"n":6,"y":[2013,2014,2016,2019,2022,2025],"q":[[2025,14,10,1,16],[2022,32,21,1,32],[2019,12,5,15,null],[2016,55,16,18,null],[2014,26,12,20,null],[2013,18,7,17,null]]},"gen-post-translational-modifications":{"n":5,"y":[2012,2013,2022,2023],"q":[[2023,21,13,1,18],[2022,43,30,1,44],[2013,2,6,17,null],[2013,5,6,17,null],[2012,11,5,16,null]]},"rdna-dna-protein-protein-protein-interaction-":{"n":5,"y":[2012,2013,2018,2022],"q":[[2022,15,13,1,17],[2018,37,13,20,null],[2013,50,14,17,null],[2013,51,14,17,null],[2012,13,5,16,null]]},"rdna-enzymatic-assays":{"n":5,"y":[2012,2016,2019,2026],"q":[[2026,35,21,1,null],[2019,25,7,16,null],[2019,45,11,17,null],[2016,44,13,18,null],[2012,17,5,16,null]]},"pam-growth-regulators-elicitors":{"n":5,"y":[2012,2021,2023,2024],"q":[[2024,47,26,2,54],[2024,49,26,2,56],[2023,29,17,1,23],[2021,31,18,27,38],[2012,34,7,16,null]]},"bio-lac-trp-ara-operons":{"n":5,"y":[2012,2016,2022,2024],"q":[[2024,51,27,2,57],[2022,51,35,2,52],[2016,3,6,17,null],[2012,52,12,16,null],[2012,53,12,16,null]]},"gen-dna-replication":{"n":5,"y":[2013,2018,2025,2026],"q":[[2026,22,15,1,null],[2025,50,31,2,55],[2025,52,32,2,57],[2018,3,4,18,null],[2013,15,7,17,null]]},"math-systems-of-linear-equations":{"n":5,"y":[2013,2014,2024,2025],"q":[[2025,34,20,2,36],[2024,28,15,1,34],[2014,3,9,20,null],[2014,5,9,20,null],[2013,40,11,17,null]]},"eng-immobilised-enzymes-diffusion-thiele-dam":{"n":5,"y":[2014,2016,2018,2022,2025],"q":[[2025,54,33,2,59],[2022,48,33,2,49],[2018,52,16,20,null],[2016,52,15,18,null],[2014,10,10,20,null]]},"bio-host-pathogen-interaction-disease":{"n":5,"y":[2014,2016,2018,2019,2024],"q":[[2024,36,18,2,42],[2019,7,4,15,null],[2018,5,4,18,null],[2016,4,6,17,null],[2014,20,11,20,null]]},"rdna-genomics-proteomics":{"n":4,"y":[2012,2013,2016,2025],"q":[[2025,38,23,2,40],[2016,45,14,18,null],[2013,43,13,17,null],[2012,21,5,16,null]]},"gen-chromosomal-variation":{"n":4,"y":[2012,2013,2021,2023],"q":[[2023,14,9,1,13],[2021,6,8,26,17],[2013,14,7,17,null],[2012,31,7,16,null]]},"eng-ideal-reactors-batch-cstr-pfr":{"n":4,"y":[2012,2016,2022,2026],"q":[[2026,49,32,2,null],[2022,59,39,2,61],[2016,50,15,18,null],[2012,54,12,16,null]]},"math-laplace-transforms":{"n":4,"y":[2013,2014,2016,2019],"q":[[2019,39,10,17,null],[2016,24,8,17,null],[2014,4,9,20,null],[2013,39,11,17,null]]},"eng-reaction-kinetics-zero-first-order":{"n":4,"y":[2014,2023,2026],"q":[[2026,60,34,2,null],[2023,47,25,2,34],[2014,49,17,20,null],[2014,51,17,20,null]]},"gen-cell-cycle-growth-control":{"n":4,"y":[2016,2019,2023,2024],"q":[[2024,48,26,2,55],[2023,39,22,1,28],[2019,6,4,15,null],[2016,5,6,17,null]]},"bio-microbial-growth-nutrition":{"n":4,"y":[2016,2019,2024,2025],"q":[[2025,36,21,2,38],[2024,15,10,1,21],[2019,40,10,17,null],[2016,29,9,17,null]]},"bio-molecular-motors-action-potential":{"n":4,"y":[2016,2018,2022,2025],"q":[[2025,51,31,2,56],[2022,54,36,2,55],[2018,15,7,19,null],[2016,35,10,17,null]]},"pam-hybridoma-technology":{"n":4,"y":[2019,2021,2023,2026],"q":[[2026,18,13,1,null],[2023,23,14,1,19],[2021,7,9,26,18],[2019,34,9,16,null]]},"eng-first-second-order-systems":{"n":4,"y":[2024,2025,2026],"q":[[2026,36,22,1,null],[2025,42,26,2,45],[2025,43,27,2,47],[2024,12,8,1,17]]},"bio-mhc-antigen-presentation":{"n":3,"y":[2013,2018,2023],"q":[[2023,17,11,1,15],[2018,33,10,19,null],[2013,7,6,17,null]]},"rdna-cdna-genomic-libraries":{"n":3,"y":[2013],"q":[[2013,8,6,17,null],[2013,52,14,17,null],[2013,53,14,17,null]]},"gen-horizontal-gene-transfer-transposons":{"n":3,"y":[2013,2019,2025],"q":[[2025,12,9,1,14],[2019,9,5,15,null],[2013,10,6,17,null]]},"rdna-protein-structure-prediction":{"n":3,"y":[2013,2018,2023],"q":[[2023,28,17,1,23],[2018,6,4,18,null],[2013,37,11,17,null]]},"gen-population-genetics":{"n":3,"y":[2014,2021,2022],"q":[[2022,36,23,1,36],[2021,48,22,28,51],[2014,37,15,20,null]]},"gen-mutations-mutagenesis":{"n":3,"y":[2016,2019,2026],"q":[[2026,43,29,2,null],[2019,11,5,15,null],[2016,28,9,17,null]]},"bio-cellular-humoral-responses":{"n":3,"y":[2016,2022,2026],"q":[[2026,37,23,1,null],[2022,38,25,1,38],[2016,38,11,17,null]]},"math-higher-order-linear-odes":{"n":3,"y":[2016,2025,2026],"q":[[2026,27,19,1,null],[2025,45,28,2,49],[2016,53,15,18,null]]},"bio-innate-immunity-inflammation":{"n":3,"y":[2018,2019],"q":[[2019,10,5,15,null],[2018,11,6,18,null],[2018,30,10,19,null]]},"pam-stem-cells":{"n":3,"y":[2018,2021,2023],"q":[[2023,41,23,1,30],[2021,18,13,27,27],[2018,24,8,19,null]]},"bio-nitrogen-fixation":{"n":3,"y":[2018,2023,2026],"q":[[2026,17,13,1,null],[2023,19,12,1,16],[2018,26,9,19,null]]},"math-random-variables":{"n":3,"y":[2018,2019,2022],"q":[[2022,31,21,1,31],[2019,49,12,17,null],[2018,42,14,20,null]]},"gen-eukaryotic-cell-structure":{"n":3,"y":[2019,2021,2022],"q":[[2022,20,16,1,22],[2021,19,13,27,28],[2019,28,8,16,null]]},"eng-pid-controllers-tuning":{"n":3,"y":[2019,2023,2026],"q":[[2026,15,12,1,null],[2023,64,29,2,43],[2019,41,10,17,null]]},"math-trapezoidal-simpson-s-rules":{"n":3,"y":[2019,2024,2026],"q":[[2026,51,33,2,null],[2024,65,31,2,70],[2019,50,12,17,null]]},"bio-microbial-techniques":{"n":3,"y":[2021,2024,2026],"q":[[2026,33,21,1,null],[2024,40,22,2,47],[2021,16,12,27,26]]},"gen-epigenetics":{"n":3,"y":[2023,2025,2026],"q":[[2026,48,31,2,null],[2025,55,33,2,60],[2023,40,22,1,29]]},"gen-dna-damage-repair":{"n":2,"y":[2012,2022],"q":[[2022,46,32,2,47],[2012,1,3,16,null]]},"rdna-cloning-vectors-plasmid-phage-cosmid-bac":{"n":2,"y":[2012,2023],"q":[[2023,45,25,1,33],[2012,2,3,16,null]]},"bio-t-b-cell-development":{"n":2,"y":[2012,2023],"q":[[2023,18,11,1,16],[2012,5,3,16,null]]},"bio-polyclonal-monoclonal-antibodies":{"n":2,"y":[2012,2013],"q":[[2013,4,6,17,null],[2012,6,3,16,null]]},"bio-autoimmunity-immunodeficiency":{"n":2,"y":[2012,2021],"q":[[2021,29,17,27,37],[2012,8,3,16,null]]},"bio-complement-system":{"n":2,"y":[2012,2014],"q":[[2014,13,10,20,null],[2012,9,3,16,null]]},"gen-extrachromosomal-inheritance":{"n":2,"y":[2012,2021],"q":[[2021,33,19,27,40],[2012,14,5,16,null]]},"pam-protoplast-fusion-hybrids-cybrids":{"n":2,"y":[2012,2023],"q":[[2023,43,24,1,31],[2012,16,5,16,null]]},"gen-regulation-of-gene-expression":{"n":2,"y":[2012,2023],"q":[[2023,13,9,1,12],[2012,27,6,16,null]]},"pam-totipotency-regeneration":{"n":2,"y":[2012,2019],"q":[[2019,44,11,17,null],[2012,36,8,16,null]]},"eng-measurement-devices-valves":{"n":2,"y":[2012,2019],"q":[[2019,42,10,17,null],[2012,37,8,16,null]]},"bio-cell-wall-gram-archaea":{"n":2,"y":[2012,2025],"q":[[2025,21,15,1,23],[2012,41,9,16,null]]},"rdna-sanger-next-gen-sequencing":{"n":2,"y":[2013,2024],"q":[[2024,23,13,1,29],[2013,9,6,17,null]]},"pam-tissue-cell-suspension-culture":{"n":2,"y":[2013],"q":[[2013,21,7,17,null],[2013,28,9,17,null]]},"rdna-immunoassays-elisa-ria-ihc":{"n":2,"y":[2014,2023],"q":[[2023,22,13,1,18],[2014,21,11,20,null]]},"bio-glycolysis-tca-cycle":{"n":2,"y":[2014,2024],"q":[[2024,25,14,1,31],[2014,24,11,20,null]]},"gen-selection-evolution-drift":{"n":2,"y":[2014,2024],"q":[[2024,43,24,2,51],[2014,35,15,20,null]]},"eng-centrifugation":{"n":2,"y":[2016,2021],"q":[[2021,47,22,28,50],[2016,9,7,17,null]]},"eng-membrane-filtration-ultrafiltration":{"n":2,"y":[2016,2019],"q":[[2019,53,12,17,null],[2016,19,8,17,null]]},"eng-extraction-adsorption-drying":{"n":2,"y":[2018,2023],"q":[[2023,49,26,2,35],[2018,45,15,20,null]]},"eng-media-formulation":{"n":2,"y":[2019,2022],"q":[[2022,14,12,1,16],[2019,2,4,15,null]]},"rdna-crispr-cas":{"n":2,"y":[2021,2026],"q":[[2026,26,18,1,null],[2021,11,10,27,21]]},"gen-cell-death-autophagy":{"n":2,"y":[2021,2024],"q":[[2024,19,11,1,25],[2021,12,10,27,22]]},"eng-feedback-feedforward-control":{"n":2,"y":[2021,2022],"q":[[2022,41,28,1,42],[2021,13,11,27,23]]},"bio-hypersensitivity":{"n":2,"y":[2021,2025],"q":[[2025,39,24,2,41],[2021,30,17,27,38]]},"rdna-dna-fingerprinting-rapd-rflp":{"n":2,"y":[2022,2024],"q":[[2024,46,25,2,53],[2022,26,20,1,27]]},"math-solving-equations-numerically":{"n":2,"y":[2022,2025],"q":[[2025,33,19,2,35],[2022,30,21,1,30]]},"bio-tolerance-immune-regulation":{"n":2,"y":[2023],"q":[[2023,16,10,1,14],[2023,36,19,1,27]]},"gen-genetic-disorders":{"n":2,"y":[2024,2026],"q":[[2026,38,24,2,null],[2024,42,24,2,49]]},"pam-cell-tissue-preservation":{"n":1,"y":[2012],"q":[[2012,7,3,16,null]]},"rdna-microscopy-light-em-fluorescence-confoca":{"n":1,"y":[2012],"q":[[2012,23,6,16,null]]},"bio-fatty-acid-oxidation":{"n":1,"y":[2012],"q":[[2012,35,7,16,null]]},"bio-vaccines-immunisation":{"n":1,"y":[2013],"q":[[2013,6,6,17,null]]},"gen-gene-interaction-complementation":{"n":1,"y":[2013],"q":[[2013,44,13,17,null]]},"pam-anchorage-dependent-culture-kinetics":{"n":1,"y":[2014],"q":[[2014,30,12,20,null]]},"gen-linkage-recombination-mapping":{"n":1,"y":[2014],"q":[[2014,47,17,20,null]]},"bio-lymphoid-organs":{"n":1,"y":[2016],"q":[[2016,37,11,17,null]]},"pam-micro-macrocarrier-culture":{"n":1,"y":[2016],"q":[[2016,41,13,18,null]]},"rdna-in-situ-hybridisation":{"n":1,"y":[2018],"q":[[2018,17,7,19,null]]},"bio-cytokines-chemokines":{"n":1,"y":[2018],"q":[[2018,27,9,19,null]]},"rdna-gene-prediction-annotation":{"n":1,"y":[2018],"q":[[2018,29,9,19,null]]},"rdna-microarrays":{"n":1,"y":[2019],"q":[[2019,8,5,15,null]]},"rdna-site-directed-mutagenesis":{"n":1,"y":[2019],"q":[[2019,27,8,16,null]]},"rdna-pcr":{"n":1,"y":[2019],"q":[[2019,31,9,16,null]]},"rdna-electrophoresis":{"n":1,"y":[2019],"q":[[2019,33,9,16,null]]},"rdna-gene-isolation-cloning":{"n":1,"y":[2021],"q":[[2021,9,9,26,19]]},"math-correlation-regression":{"n":1,"y":[2021],"q":[[2021,43,21,28,47]]},"math-single-step-ode-methods":{"n":1,"y":[2022],"q":[[2022,47,32,2,48]]},"rdna-metabolic-engineering-systems-biology":{"n":1,"y":[2022],"q":[[2022,57,38,2,58]]},"rdna-southern-northern-blotting":{"n":1,"y":[2023],"q":[[2023,24,14,1,20]]},"gen-protein-trafficking":{"n":1,"y":[2024],"q":[[2024,17,10,1,23]]},"pam-animal-cloning":{"n":1,"y":[2024],"q":[[2024,20,12,1,26]]},"math-gradient-divergence-curl":{"n":1,"y":[2024],"q":[[2024,32,17,2,39]]},"bio-history-of-microbiology":{"n":1,"y":[2025],"q":[[2025,11,9,1,14]]},"pam-biomass-metabolite-production":{"n":1,"y":[2025],"q":[[2025,19,14,1,21]]},"rdna-recombinant-protein-strategies":{"n":1,"y":[2025],"q":[[2025,20,14,1,22]]},"rdna-flow-cytometry":{"n":1,"y":[2026],"q":[[2026,14,11,1,null]]},"gen-extracellular-matrix":{"n":1,"y":[2026],"q":[[2026,29,20,1,null]]}},"src":{"2026":{"p":"https://gate2026.iitg.ac.in/doc/download/2026/QPs/BT.pdf","k":"https://gate2026.iitg.ac.in/doc/download/2026/Keys/BT_Keys.pdf","s":null},"2025":{"p":"https://gate2026.iitg.ac.in/doc/download/2025/BT2025.pdf","k":"https://gate2026.iitg.ac.in/doc/download/2025_Key/BT_Keys.pdf","s":"https://assets.collegedunia.com/public/image/GATE_2025_BIOTECHNOLOGY_4c9fbf0f41671da8051eb26e1faabb4d.pdf"},"2024":{"p":"https://gate2026.iitg.ac.in/doc/download/2024/BT24S5.pdf","k":"https://gate2026.iitg.ac.in/doc/download/2024/BTFinalAnswerKey.pdf","s":"https://assets.collegedunia.com/public/image/GATE_2024_Biotechnology_Question_Paper_with_Solutions_62fe28b8de560d99b72c783f84e23897.pdf"},"2023":{"p":"https://gate2026.iitg.ac.in/doc/download/2023/bt_2023.pdf","k":"https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/BT_ANS_GATE2023.pdf","s":"https://image-static.collegedunia.com/public/image/GATE_2023_Biotechnology_sol_a7597a65cb885085f75cfbaa6b1484e1.pdf"},"2022":{"p":"https://gate2026.iitg.ac.in/doc/download/2022/bt_2022.pdf","k":"https://gate2026.iitg.ac.in/doc/download/Answer_keys2022/bt_2022.pdf","s":"https://image-static.collegedunia.com/public/image/GATE_2022_Biotechnology_BT_Question_Paper_with_Solutions_5326eb2c175f16de9d99ecf3245ab73d.pdf"},"2021":{"p":"http://pathfinderacademy.in/assets/downloads/gate-biotechnology/previous-year-question-papers-2021.pdf","k":null,"s":"https://image-static.collegedunia.com/public/image/GATE_2021_Biotechnology_BT_Question_Paper_with_Solutions_fb4728b7c8bb48d0cd95ce087700dc30.pdf"},"2019":{"p":"http://pathfinderacademy.in/assets/downloads/gate-biotechnology/previous-year-question-papers-2019.pdf","k":null,"s":null},"2018":{"p":"https://easybiologyclass.com/wp-content/uploads/2025/01/GATE-BT-2018-Solved-Paper-PDF-1.pdf","k":null,"s":null},"2016":{"p":"https://easybiologyclass.com/wp-content/uploads/2025/01/GATE-BT-2016-Solved-Paper-PDF-1.pdf","k":null,"s":null},"2014":{"p":"https://easybiologyclass.com/wp-content/uploads/2025/01/GATE-BT-2014-Solved-Paper-PDF-1.pdf","k":null,"s":null},"2013":{"p":"https://easybiologyclass.com/wp-content/uploads/2025/01/GATE-BT-2013-Solved-Paper-PDF-1.pdf","k":null,"s":null},"2012":{"p":"https://easybiologyclass.com/wp-content/uploads/2025/01/GATE-BT-2012-Solved-Paper-PDF-1.pdf","k":null,"s":null}},"missing":[2015,2017,2020],"dropped":{"Stoichiometry & degree of reduction":13,"Integration & geometry":13,"Fluid flow & rheology":8,"Heat transfer":7,"Mass & energy balance":7,"Mass transfer & kLa":6,"Thermodynamics":5}};
  /* PYQ:END */
  var HIGH_MIN = 5;

  /* Institute that set each GATE paper. Questions from papers set by the same institute as
     EXAM_YEAR's paper get a star in the question list. */
  var EXAM_YEAR = 2027;
  var SETTER = {
    2011: 'IIT Madras', 2012: 'IIT Delhi', 2013: 'IIT Bombay', 2014: 'IIT Kharagpur',
    2015: 'IIT Kanpur', 2016: 'IISc Bangalore', 2017: 'IIT Roorkee', 2018: 'IIT Guwahati',
    2019: 'IIT Madras', 2020: 'IIT Delhi', 2021: 'IIT Bombay', 2022: 'IIT Kharagpur',
    2023: 'IIT Kanpur', 2024: 'IISc Bangalore', 2025: 'IIT Roorkee', 2026: 'IIT Guwahati',
    2027: 'IIT Madras'
  };

  function slug(s) {
    return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  }

  function build() {
    var sections = [];
    var topics = [];
    RAW.forEach(function (sec) {
      var section = { id: sec[0], name: sec[1], short: sec[2], subjects: [] };
      sec[3].forEach(function (sub) {
        var subject = { id: sec[0] + '-' + slug(sub[0]), name: sub[0], topics: [] };
        sub[1].forEach(function (t) {
          var id = sec[0] + '-' + slug(t[0]);
          var asked = PYQ && PYQ.topics[id];
          topics.push({
            id: id, name: t[0], keys: t[1], sectionId: section.id, subjectId: subject.id,
            high: PYQ ? !!(asked && asked.n >= HIGH_MIN) : !!t[2],
            asked: asked ? asked.n : 0, askedYears: asked ? asked.y : []
          });
          subject.topics.push(id);
        });
        section.subjects.push(subject);
      });
      sections.push(section);
    });
    return { sections: sections, topics: topics, pyq: PYQ, highMin: HIGH_MIN, examYear: EXAM_YEAR, setter: SETTER };
  }

  var SYLLABUS = build();
  if (typeof module !== 'undefined' && module.exports) module.exports = SYLLABUS;
  else root.SYLLABUS = SYLLABUS;
})(this);
