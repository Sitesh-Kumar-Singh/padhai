/* Revision flashcards: Fundamentals of Biological Engineering (bioreaction engineering,
   upstream and downstream processing, process control).
   Markup: x^{2} power, C_{s} subscript, **bold**, \n new line. Add new cards at the END of a topic. */
(function (D) {
  // ---------------- Bioreaction Engineering ----------------
  D['eng-reaction-kinetics-zero-first-order'] = [
    ['Zero-order reaction: rate law, integrated form, half-life', '−dC/dt = k\nC = C_{0} − kt\nt_{1/2} = C_{0}/2k (depends on C_{0})\nk units: mol L^{−1} s^{−1}'],
    ['First-order reaction: rate law, integrated form, half-life', '−dC/dt = kC\nln(C_{0}/C) = kt\nt_{1/2} = 0.693/k (independent of C_{0})\nk units: s^{−1}'],
    ['Second-order reaction (one reactant)', '−dC/dt = kC^{2}\n1/C − 1/C_{0} = kt\nt_{1/2} = 1/(kC_{0})'],
    ['Arrhenius equation', 'k = A e^{−E_{a}/RT}\nln(k_{2}/k_{1}) = (E_{a}/R)(1/T_{1} − 1/T_{2})\nR = 8.314 J mol^{−1} K^{−1}'],
    ['Q_{10} temperature coefficient', 'Q_{10} = (k_{T+10}/k_{T}); for most biological reactions ≈ 2–3.'],
    ['How to find reaction order from data', 'Straight line of C vs t ⇒ zero order; ln C vs t ⇒ first order; 1/C vs t ⇒ second order. Or check how t_{1/2} varies with C_{0}.']
  ];
  D['eng-enzyme-kinetics-in-reactors'] = [
    ['Batch enzyme reactor time (Michaelis–Menten)', 't = [(S_{0} − S) + K_{m} ln(S_{0}/S)] / V_{max}'],
    ['CSTR (chemostat) enzyme reactor', 'Residence time τ = V/F = (S_{0} − S)(K_{m} + S) / (V_{max} S)'],
    ['PFR enzyme reactor', 'Same as batch with τ in place of t:\nV_{max}τ = (S_{0} − S) + K_{m} ln(S_{0}/S)'],
    ['Conversion form for MM in a batch/PFR', 'With X = (S_{0} − S)/S_{0}: V_{max}t = S_{0}X − K_{m} ln(1 − X)'],
    ['Enzyme deactivation (first order)', 'E = E_{0}e^{−k_{d}t}; half-life t_{1/2} = ln2/k_{d}. So V_{max} also decays the same way.'],
    ['When does MM look first order or zero order?', 'S ≪ K_{m}: v ≈ (V_{max}/K_{m})S, first order.\nS ≫ K_{m}: v ≈ V_{max}, zero order.']
  ];
  D['eng-ideal-reactors-batch-cstr-pfr'] = [
    ['Batch reactor design equation', 't = C_{A0} ∫_{0}^{X} dX / (−r_{A})'],
    ['CSTR (mixed flow) design equation', 'τ = V/v_{0} = C_{A0}X / (−r_{A}), with rate at exit conditions.'],
    ['PFR design equation', 'τ = C_{A0} ∫_{0}^{X} dX / (−r_{A})'],
    ['First-order reaction in a CSTR', 'C/C_{0} = 1/(1 + kτ); X = kτ/(1 + kτ)'],
    ['First-order reaction in a PFR', 'C/C_{0} = e^{−kτ}; X = 1 − e^{−kτ}; kτ = −ln(1 − X)'],
    ['PFR vs CSTR volume for positive-order reactions', 'PFR needs less volume for the same conversion. CSTR better for autocatalytic reactions at low conversion (cell growth) and for substrate-inhibited kinetics.'],
    ['N equal CSTRs in series (first order)', 'C_{N}/C_{0} = 1/(1 + kτ_{i})^{N}; approaches PFR as N ⇒ ∞.'],
    ['Space time and space velocity', 'τ = V/v_{0} (time to process one reactor volume); space velocity = 1/τ. Dilution rate D in bioreactors = F/V = 1/τ.']
  ];
  D['eng-immobilised-enzymes-diffusion-thiele-dam'] = [
    ['Thiele modulus for first-order reaction in a sphere', 'φ = (R/3)√(k/D_{e}) (with R/3 = V_{p}/A_{p} as characteristic length)\nFor Michaelis–Menten first-order region: k = V_{max}/K_{m}'],
    ['Effectiveness factor', 'η = observed rate ÷ rate without diffusion limitation.\nSphere (first order): η = (1/φ)[1/tanh(3φ) − 1/(3φ)]\nSlab: η = tanh(φ)/φ'],
    ['Limits of the Thiele modulus', 'φ small (< 0.3): η ≈ 1, reaction-limited.\nφ large (> 3): η ≈ 1/φ, strong internal diffusion limitation.'],
    ['Damköhler number', 'Da = maximum reaction rate ÷ maximum external mass-transfer rate = V_{max}/(k_{L}a S_{b}) (or V_{max}′/(k_{L}S_{b}) per area).\nDa ≫ 1: film diffusion limited; Da ≪ 1: reaction limited.'],
    ['Observable (Weisz) modulus', 'Φ = (R/3)^{2} × observed rate ÷ (D_{e}S_{s}). Φ ≪ 0.3: no internal limitation; Φ ≫ 3: strong limitation.'],
    ['Methods of enzyme immobilisation', 'Adsorption, covalent binding, entrapment (alginate, polyacrylamide gel), encapsulation, cross-linking (glutaraldehyde).'],
    ['Effective diffusivity in a porous particle', 'D_{e} = D ε / τ (ε porosity, τ tortuosity).'],
    ['Effect of diffusion limitation on apparent K_{m}', 'Apparent K_{m} rises (immobilised enzyme looks less affine); apparent activation energy can halve under strong internal limitation.']
  ];
  D['eng-cell-growth-substrate-product-kinetics'] = [
    ['Monod equation', 'µ = µ_{max}S / (K_{s} + S)\nK_{s}: substrate concentration at µ = µ_{max}/2'],
    ['Specific growth rate and doubling time', 'µ = (1/X)(dX/dt)\nExponential: X = X_{0}e^{µt}\nt_{d} = ln2/µ = 0.693/µ'],
    ['Yield coefficients', 'Y_{X/S} = −ΔX/ΔS (g cells per g substrate)\nY_{P/S} = −ΔP/ΔS\nY_{X/O2} = ΔX/ΔO_{2}'],
    ['Pirt maintenance equation', '1/Y_{X/S}(observed) = 1/Y_{G} + m_{s}/µ\nSubstrate use: q_{s} = µ/Y_{G} + m_{s}'],
    ['Luedeking–Piret equation', 'q_{p} = αµ + β (or dP/dt = α dX/dt + βX)\nα only: growth-associated (ethanol, lactic acid)\nβ only: non-growth-associated (antibiotics, secondary metabolites)\nBoth: mixed'],
    ['Specific rates', 'Substrate uptake q_{s} = −(1/X)(dS/dt)\nProduct formation q_{p} = (1/X)(dP/dt)\nq_{s} = µ/Y_{X/S}'],
    ['Other growth models', 'Blackman (linear then flat), Tessier µ = µ_{max}(1 − e^{−S/K}), Moser µ = µ_{max}S^{n}/(K_{s} + S^{n}), Contois µ = µ_{max}S/(BX + S) (depends on cell density).'],
    ['Substrate and product inhibition in growth', 'Substrate (Andrews/Haldane): µ = µ_{max}S/(K_{s} + S + S^{2}/K_{i})\nProduct (non-competitive): µ = µ_{max}S/(K_{s} + S) · K_{p}/(K_{p} + P)'],
    ['Logistic growth equation', 'dX/dt = kX(1 − X/X_{∞}); S-shaped curve; X = X_{0}e^{kt} / [1 − (X_{0}/X_{∞})(1 − e^{kt})]'],
    ['Death kinetics', 'dX_{d}/dt = −k_{d}X; net growth µ_{net} = µ − k_{d}.'],
    ['Degree of reduction and elemental balance', 'γ (per C-mol) with C = 4, H = 1, O = −2, N = −3 (NH_{3} source). Glucose γ = 4; biomass CH_{1.8}O_{0.5}N_{0.2} ≈ 4.2. Electron balance (yields in C-mol per C-mol): γ_{s} = Y_{X/S}γ_{X} + Y_{P/S}γ_{P} + 4·(O_{2} used per C-mol substrate).'],
    ['Respiratory quotient', 'RQ = mol CO_{2} produced ÷ mol O_{2} consumed. Glucose aerobic RQ = 1; fats ≈ 0.7; RQ > 1 hints at fermentation (ethanol).']
  ];
  D['eng-structured-unstructured-models'] = [
    ['Unstructured vs structured model', 'Unstructured: cell = one lumped variable (biomass X), e.g. Monod.\nStructured: cell split into components (RNA, protein, enzymes), cell state changes with time.'],
    ['Segregated vs non-segregated model', 'Segregated: cells differ from each other (age, size) – population balance.\nNon-segregated: all cells identical (average cell).'],
    ['Simplest model category', 'Unstructured, non-segregated: balanced growth assumption, good for steady state and exponential growth.'],
    ['When are structured models needed?', 'Transient conditions: lag phase, diauxie, shifts in dilution rate, plasmid instability, recombinant protein induction.']
  ];
  D['eng-batch-fed-batch-continuous-operation'] = [
    ['Batch time to reach biomass X', 't = (1/µ_{max}) ln(X/X_{0}) (exponential phase, plus lag time t_{lag}).'],
    ['Chemostat steady-state balance', 'Cell balance: µ = D (no cells in feed)\nD = F/V'],
    ['Chemostat steady-state substrate and biomass (Monod)', 'S = K_{s}D/(µ_{max} − D)\nX = Y_{X/S}(S_{0} − S)'],
    ['Washout dilution rate', 'D_{crit} = µ_{max}S_{0}/(K_{s} + S_{0}) ≈ µ_{max} when S_{0} ≫ K_{s}. Above it, X ⇒ 0.'],
    ['Chemostat productivity and its maximum', 'Productivity = D·X\nD at maximum: D_{opt} = µ_{max}[1 − √(K_{s}/(K_{s} + S_{0}))]'],
    ['Batch vs continuous productivity', 'Batch productivity = X_{max}/(t_{batch} + t_{down-time}). Continuous is usually higher but risks contamination and strain instability.'],
    ['Chemostat with maintenance or death', 'With death: µ = D + k_{d}. With maintenance: X = D(S_{0} − S)/(D/Y_{G} + m_{s}).'],
    ['Fed-batch: why and how', 'Feed substrate gradually to avoid substrate inhibition, catabolite repression and overflow metabolism (Crabtree in yeast, acetate in E. coli); reach high cell density.'],
    ['Fed-batch quasi-steady state', 'Volume grows V = V_{0} + Ft; D = F/V falls with time; µ ≈ D; total biomass XV rises linearly: XV = X_{0}V_{0} + FY_{X/S}S_{0}t.'],
    ['Chemostat vs turbidostat', 'Chemostat: fixed feed rate, growth limited by a nutrient (D < µ_{max}).\nTurbidostat: feed adjusted to keep turbidity (X) constant; works near µ_{max}.'],
    ['Chemostat with cell recycle', 'Recycle ratio α and concentration factor β: µ = D[1 + α(1 − β)]. Allows D > µ_{max} without washout.']
  ];
  D['eng-reactor-design-scale-up'] = [
    ['Common scale-up criteria', 'Constant P/V (power per volume), constant k_{L}a, constant impeller tip speed (πND), constant mixing time, constant Reynolds number. Cannot keep them all constant together.'],
    ['Impeller Reynolds number', 'Re = ρND^{2}/µ (N rev/s, D impeller diameter). Turbulent if Re > 10^{4}, laminar if Re < 10.'],
    ['Power number and ungassed power', 'N_{P} = P/(ρN^{3}D^{5})\nTurbulent: P = N_{P}ρN^{3}D^{5} (N_{P} ≈ 5–6 for Rushton turbine)\nLaminar: P ∝ µN^{2}D^{3}'],
    ['Scale-up at constant P/V (geometric similarity)', 'P/V ∝ N^{3}D^{2} ⇒ N_{2} = N_{1}(D_{1}/D_{2})^{2/3}'],
    ['Scale-up at constant tip speed', 'N_{2}D_{2} = N_{1}D_{1} ⇒ N_{2} = N_{1}(D_{1}/D_{2}). P/V falls on scale-up.'],
    ['Gassed power and aeration number', 'Aeration lowers power: P_{g}/P ≈ 0.4–0.7. Aeration number N_{a} = Q/(ND^{3}). Flooding when gas overwhelms the impeller.'],
    ['Mixing time and circulation time', 'Mixing time t_{m} ≈ 4 × circulation time; t_{m} rises on scale-up at constant P/V. Constant mixing time needs huge power on scale-up.'],
    ['Standard stirred-tank geometry', 'Liquid height H ≈ tank diameter D_{T}; impeller D ≈ D_{T}/3; 4 baffles of width D_{T}/10–D_{T}/12.'],
    ['Types of bioreactors', 'Stirred tank, bubble column, airlift (internal/external loop), packed bed, fluidised bed, membrane, photobioreactor.'],
    ['Heat generated by aerobic growth', 'About 460 kJ of heat per mol O_{2} consumed (Cooney), so heat load ≈ 460 × OUR.'],
    ['Oxygen transfer rate', 'OTR = k_{L}a(C* − C_{L}). C* is saturation DO (≈ 7–8 mg/L in water at 25–30 °C; Henry’s law C* = p_{O2}/H).'],
    ['Oxygen balance at steady state', 'k_{L}a(C* − C_{L}) = q_{O2}X (OUR). Keep C_{L} above the critical DO (often 10–50% air saturation).'],
    ['Dynamic gassing-out method for k_{L}a', 'Stop air, DO falls at slope −q_{O2}X (gives OUR); restart air: dC_{L}/dt = k_{L}a(C* − C_{L}) − q_{O2}X. Plot C_{L} vs (dC_{L}/dt + OUR): slope −1/k_{L}a. Without cells: ln(C* − C_{L}) vs t has slope −k_{L}a.'],
    ['Correlation for k_{L}a in stirred tanks', 'k_{L}a = K(P_{g}/V)^{α}(v_{s})^{β}, v_{s} superficial gas velocity; α ≈ 0.4–0.7, β ≈ 0.5.'],
    ['Ways to raise oxygen transfer', 'More agitation (higher a, k_{L}), more air flow, O_{2}-enriched air or higher pressure (higher C*), smaller bubbles, lower temperature; avoid too much antifoam.']
  ];
  // ---------------- Upstream & Downstream Processing ----------------
  D['eng-media-formulation'] = [
    ['Components of a fermentation medium', 'Carbon source, nitrogen source, minerals (P, S, Mg, K, trace metals), growth factors, buffers, antifoam, precursors, inducers, water.'],
    ['Common cheap industrial substrates', 'Carbon: molasses, corn steep liquor, starch hydrolysate, whey, glycerol. Nitrogen: corn steep liquor, soybean meal, yeast extract, ammonium salts, urea.'],
    ['Defined vs complex medium', 'Defined (synthetic): exact chemical composition known; reproducible.\nComplex: has extracts (yeast extract, peptone) of unknown exact composition; richer, cheaper.'],
    ['Calculating medium amount from stoichiometry', 'Substrate needed ≈ X_{final}/Y_{X/S}; nitrogen from biomass composition (~12% N in dry cells); same for P, S.'],
    ['Precursors and inducers (examples)', 'Phenylacetic acid ⇒ penicillin G side chain; IPTG ⇒ lac-promoter expression; methanol ⇒ AOX1 promoter in Pichia.']
  ];
  D['eng-sterilisation-of-air-media'] = [
    ['Thermal death kinetics', 'dN/dt = −k_{d}N ⇒ ln(N_{0}/N) = k_{d}t'],
    ['Del factor (∇)', '∇ = ln(N_{0}/N) = ∫ k_{d} dt; total ∇ = ∇_{heating} + ∇_{holding} + ∇_{cooling}'],
    ['Temperature dependence of k_{d}', 'Arrhenius: k_{d} = A e^{−E_{d}/RT}. Spore death E_{d} ≈ 250–300 kJ/mol, much higher than for nutrients (≈ 80–100 kJ/mol), so high-temperature short-time (HTST) kills spores while saving nutrients.'],
    ['D-value and Z-value', 'D: time at a temperature for a 90% (one log) kill; D = 2.303/k_{d}.\nZ: temperature rise that cuts D by 10× (≈ 10 °C for spores).'],
    ['F_{0} value', 'Equivalent minutes at 121.1 °C with Z = 10 °C; F = D × log(N_{0}/N).'],
    ['Probability of failed sterilisation', 'Target N final = 10^{−3} (1 in 1000 batches contaminated). Example: N_{0} = 10^{12} spores ⇒ ∇ = ln(10^{15}) ≈ 34.5.'],
    ['Batch vs continuous sterilisation', 'Continuous (HTST, 140 °C for seconds): less nutrient loss, energy recovery, better scale-up. Batch: simpler, longer heating and cooling.'],
    ['Air sterilisation', 'Depth filters (glass wool; work by impaction, interception, diffusion) or membrane cartridge filters 0.2 µm. Filter efficiency: ln(N_{0}/N) = KL (log penetration).'],
    ['Continuous sterilizer axial dispersion', 'Peclet number Pe = uL/D_{z}; high Pe ⇒ plug flow ⇒ less over- and under-heating.']
  ];
  D['eng-membrane-filtration-ultrafiltration'] = [
    ['Membrane processes by pore size', 'Microfiltration (0.1–10 µm, cells), ultrafiltration (1–100 nm, proteins; rated by MWCO), nanofiltration (ions, small organics), reverse osmosis (salts, water only).'],
    ['Darcy’s law / flux through a membrane', 'J = ΔP/(µR_{m}); with fouling J = ΔP/(µ(R_{m} + R_{f}))'],
    ['Cross-flow vs dead-end filtration', 'Dead-end: feed perpendicular, cake builds up.\nCross-flow (tangential): feed sweeps the membrane, less fouling and polarisation.'],
    ['Concentration polarisation and gel layer model', 'Solute builds up at the membrane: J = k ln(C_{G}/C_{B}) (k mass-transfer coefficient, C_{G} gel, C_{B} bulk). Flux becomes pressure-independent.'],
    ['Osmotic pressure model', 'J = (ΔP − Δπ)/(µR_{m}); van ’t Hoff π = iCRT.'],
    ['Rejection coefficient and diafiltration', 'R = 1 − C_{permeate}/C_{retentate}. Diafiltration: add buffer while filtering to wash out small solutes (buffer exchange).']
  ];
  D['eng-centrifugation'] = [
    ['Stokes settling velocity', 'v_{g} = d_{p}^{2}(ρ_{p} − ρ_{f})g / (18µ)'],
    ['Settling velocity in a centrifuge', 'v_{c} = d_{p}^{2}(ρ_{p} − ρ_{f})ω^{2}r / (18µ)'],
    ['Relative centrifugal force (g-force)', 'RCF = ω^{2}r/g = 1.118 × 10^{−5} × r(cm) × rpm^{2}'],
    ['Sigma factor (Σ) and capacity', 'Q = v_{g}Σ. Σ is the equivalent settling area of the centrifuge. Scale-up: Q_{1}/Σ_{1} = Q_{2}/Σ_{2}.\nTubular bowl: Σ ≈ πω^{2}L(3r_{bowl}^{2} + r_{liquid}^{2})/(2g)'],
    ['Sedimentation coefficient', 's = v/(ω^{2}r), unit Svedberg (1 S = 10^{−13} s). Not additive (70S = 50S + 30S).'],
    ['Types of centrifuges', 'Tubular bowl, disc stack (most common in bioprocess), basket (filtering), decanter (scroll, high solids), ultracentrifuge (analytical, preparative).'],
    ['Density gradient centrifugation', 'Rate-zonal (sucrose gradient, separates by size/shape) vs isopycnic (CsCl, separates by buoyant density; DNA bands).']
  ];
  D['eng-cell-disruption'] = [
    ['Mechanical cell disruption methods', 'High-pressure homogeniser (Manton–Gaulin, French press), bead mill, ultrasonication, freeze–thaw.'],
    ['Non-mechanical methods', 'Enzymatic (lysozyme for Gram +, with EDTA for Gram −; zymolyase for yeast), detergents (SDS, Triton X-100), osmotic shock, alkali, solvents.'],
    ['Homogeniser kinetics', 'ln(R_{m}/(R_{m} − R)) = kNP^{a}\nR protein released, R_{m} maximum, N number of passes, P pressure, a ≈ 2.9 for yeast.'],
    ['Bead mill kinetics', 'First order: ln(R_{m}/(R_{m} − R)) = kt (batch).'],
    ['Problems after disruption', 'Heat (cool the process), fine debris hard to remove, viscosity from DNA (add nuclease), proteases (add inhibitors).']
  ];
  D['eng-chromatography-iex-gel-hic-affinity-hplc'] = [
    ['Retention factor and selectivity', 'k′ = (t_{R} − t_{0})/t_{0}\nα = k′_{2}/k′_{1}'],
    ['Resolution', 'R_{s} = 2(t_{R2} − t_{R1})/(w_{1} + w_{2}). R_{s} ≥ 1.5 ⇒ baseline separation.\nPurnell: R_{s} = (√N/4)·((α − 1)/α)·(k′/(1 + k′))'],
    ['Plate number and plate height', 'N = 16(t_{R}/w)^{2} = 5.54(t_{R}/w_{1/2})^{2}\nHETP H = L/N'],
    ['Van Deemter equation', 'H = A + B/u + Cu\nA: eddy diffusion, B: longitudinal diffusion, C: mass-transfer resistance. Best flow u_{opt} = √(B/C).'],
    ['Ion-exchange chromatography', 'Anion exchanger (+ve resin: DEAE, Q) binds negative proteins (pH > pI). Cation exchanger (−ve: CM, S) binds positive proteins (pH < pI). Elute with salt gradient or pH change.'],
    ['Gel filtration (size exclusion)', 'Large molecules elute first (excluded from pores). K_{av} = (V_{e} − V_{0})/(V_{t} − V_{0}); log MW roughly linear with K_{av}. Used for desalting and MW estimation.'],
    ['Hydrophobic interaction chromatography', 'Bind at high salt (ammonium sulfate), elute with decreasing salt. Matrix: phenyl or octyl Sepharose. Milder than reverse phase.'],
    ['Affinity chromatography (examples)', 'Protein A/G: IgG Fc\nNi-NTA (IMAC): His-tag, elute with imidazole\nGlutathione: GST-tag\nAmylose: MBP\nLectins: glycoproteins\nHeparin: DNA-binding proteins'],
    ['Reverse-phase HPLC', 'Non-polar stationary phase (C18), polar mobile phase; elute with increasing organic (acetonitrile). Polar compounds come off first. Normal phase is the opposite.'],
    ['Chromatography detection and partition coefficient', 'K_{D} = C_{stationary}/C_{mobile}; V_{R} = V_{m} + K_{D}V_{s}. UV at 280 nm for proteins.']
  ];
  D['eng-extraction-adsorption-drying'] = [
    ['Partition coefficient and extraction factor', 'K = C_{extract}/C_{raffinate}\nExtraction factor E = K·V_{E}/V_{R}'],
    ['Fraction left after n stages of fresh solvent', 'Fraction remaining = 1/(1 + E)^{n}. Many small extractions beat one big extraction.'],
    ['Aqueous two-phase systems', 'PEG–dextran or PEG–salt phases; gentle for proteins; partition depends on size, charge, hydrophobicity. Used for enzymes and cell debris removal.'],
    ['Adsorption isotherms', 'Langmuir: q = q_{max}KC/(1 + KC) (monolayer, saturates)\nFreundlich: q = KC^{1/n} (empirical, heterogeneous surface)\nLinear: q = KC'],
    ['Breakthrough curve', 'Outlet concentration vs time from a packed adsorber; breakthrough point when outlet reaches a set fraction (e.g. 5–10%) of feed. Sharper curve = better column use.'],
    ['Precipitation methods', 'Salting out (ammonium sulfate, high ionic strength), organic solvent (cold acetone/ethanol), isoelectric (pH = pI), polymers (PEG). Cohn equation: log S = β − K_{s}I.'],
    ['Drying methods for biologicals', 'Freeze drying (lyophilisation: freeze, primary drying by sublimation, secondary drying), spray drying (fast, heat-sensitive OK), drum, vacuum drying.'],
    ['Supercritical fluid extraction', 'Supercritical CO_{2} (above 31 °C, 73.8 bar) used to extract caffeine, essential oils; low toxicity, easy to remove.']
  ];
  D['eng-measurement-devices-valves'] = [
    ['Temperature sensors', 'Thermocouple (voltage from two metals), RTD (Pt100 resistance thermometer, most used in bioreactors), thermistor.'],
    ['Dissolved oxygen probes', 'Clark polarographic (applied voltage, Pt cathode reduces O_{2}), galvanic (self-powered), optical (luminescence quenching). Read % air saturation.'],
    ['pH electrode', 'Glass electrode + reference (Ag/AgCl); ~59 mV per pH unit at 25 °C (Nernst). Needs steam-sterilisable design in fermenters.'],
    ['Flow and pressure measurement', 'Flow: rotameter, mass flow meter (thermal), magnetic, orifice/venturi (ΔP ∝ Q^{2}). Pressure: Bourdon gauge, diaphragm, strain gauge.'],
    ['Control valve characteristics', 'Linear, equal-percentage, quick-opening. Air-to-open (fail-closed) vs air-to-close (fail-open): choose the safe failure position.'],
    ['Off-gas analysis', 'Paramagnetic analyser (O_{2}), infrared (CO_{2}), mass spectrometer. Gives OUR, CER and RQ.']
  ];
  D['eng-first-second-order-systems'] = [
    ['First-order system transfer function', 'G(s) = K/(τs + 1); K steady-state gain, τ time constant.'],
    ['First-order step response', 'y(t) = KA(1 − e^{−t/τ}). Reaches 63.2% at t = τ, 86.5% at 2τ, 95% at 3τ, 98% at 4τ.'],
    ['Second-order system transfer function', 'G(s) = K/(τ^{2}s^{2} + 2ζτs + 1); ζ damping ratio.\nζ < 1 underdamped (oscillates), ζ = 1 critically damped, ζ > 1 overdamped.'],
    ['Underdamped step response features', 'Overshoot = exp(−πζ/√(1 − ζ^{2}))\nDecay ratio = overshoot^{2}\nPeriod T = 2πτ/√(1 − ζ^{2})'],
    ['Examples of first-order systems', 'Liquid tank with outflow (τ = AR), thermometer bulb, CSTR mixing (τ = V/F). Two first-order systems in series ⇒ overdamped second-order.'],
    ['Dead time (transport lag)', 'G(s) = e^{−θs}; pure delay, makes control harder. First-order plus dead time: Ke^{−θs}/(τs + 1).']
  ];
  D['eng-feedback-feedforward-control'] = [
    ['Feedback vs feedforward control', 'Feedback: measures the controlled variable, acts on the error; corrects any disturbance but only after it shows.\nFeedforward: measures the disturbance and acts before it affects the output; needs a model; often combined with feedback.'],
    ['Closed-loop transfer function (servo)', 'Y/Y_{sp} = G_{c}G_{v}G_{p}/(1 + G_{c}G_{v}G_{p}G_{m})'],
    ['Stability criteria', 'All roots of 1 + G_{OL} = 0 (characteristic equation) must have negative real parts. Tests: Routh array, Bode (gain margin, phase margin), Nyquist.'],
    ['Routh test rule', 'Number of sign changes in the first column = number of roots in the right half-plane (unstable).'],
    ['Cascade, ratio, split-range control', 'Cascade: outer loop sets the set point of a fast inner loop.\nRatio: keep two flows in a fixed ratio.\nSplit-range: one controller drives two valves (e.g. heating and cooling, acid and base).'],
    ['Typical bioreactor control loops', 'Temperature (jacket water), pH (acid/base addition), DO (agitation, air flow, O_{2} enrichment, cascade), foam (antifoam), pressure (back-pressure valve).']
  ];
  D['eng-pid-controllers-tuning'] = [
    ['PID controller equation', 'u(t) = K_{c}[e + (1/τ_{I})∫e dt + τ_{D} de/dt]\nG_{c}(s) = K_{c}(1 + 1/(τ_{I}s) + τ_{D}s)'],
    ['Effect of P, I and D action', 'P: fast, leaves offset\nI: removes offset, can cause oscillation\nD: anticipates, reduces overshoot, amplifies noise'],
    ['Offset with P-only control (first-order process, unit step)', 'Offset = 1/(1 + K_{c}K_{p}) for a set-point step. Larger K_{c} = smaller offset.'],
    ['Ziegler–Nichols closed-loop tuning', 'Find ultimate gain K_{u} and period P_{u} (sustained oscillation).\nP: K_{c} = 0.5K_{u}\nPI: K_{c} = 0.45K_{u}, τ_{I} = P_{u}/1.2\nPID: K_{c} = 0.6K_{u}, τ_{I} = P_{u}/2, τ_{D} = P_{u}/8'],
    ['Proportional band', 'PB (%) = 100/K_{c} (dimensionless gain). Narrow band = high gain.'],
    ['Integral windup', 'Integral term keeps growing while the valve is saturated, causing big overshoot later; fixed with anti-reset-windup.'],
    ['Performance criteria for tuning', 'IAE = ∫|e|dt, ISE = ∫e^{2}dt, ITAE = ∫t|e|dt; also quarter decay ratio (Z–N aim).']
  ];
})(self.DECK = self.DECK || {});
