/* GATE 2027 Biotechnology (BT) syllabus, split into trackable topics.
   Source: official GATE 2027 BT syllabus (IIT Madras), six sections, plus General Aptitude.
   Each topic: [name, keywords used by the log parser, high-weight starting guess (1/0)].
   "High weight" flags are a starting guess from commonly asked areas; she can change them in the app. */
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
          topics.push({ id: id, name: t[0], keys: t[1], high: !!t[2], sectionId: section.id, subjectId: subject.id });
          subject.topics.push(id);
        });
        section.subjects.push(subject);
      });
      sections.push(section);
    });
    return { sections: sections, topics: topics };
  }

  var SYLLABUS = build();
  if (typeof module !== 'undefined' && module.exports) module.exports = SYLLABUS;
  else root.SYLLABUS = SYLLABUS;
})(this);
