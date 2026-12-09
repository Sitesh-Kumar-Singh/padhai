/* Revision flashcards: Engineering Mathematics. DECK[topicId] = [[front, back], ...].
   Markup: x^{2} power, C_{s} subscript, **bold**, \n new line. Add new cards at the END of a
   topic's list: a card's saved progress is tied to its position. */
(function (D) {
  D['math-matrices-determinants'] = [
    ['det(AB), det(A^{T}), det(kA) for an n×n matrix', 'det(AB) = det(A)·det(B)\ndet(A^{T}) = det(A)\ndet(kA) = k^{n}·det(A)'],
    ['Inverse of a 2×2 matrix [a b; c d]', 'A^{-1} = (1 / (ad − bc)) · [d −b; −c a]\nExists only if ad − bc ≠ 0'],
    ['Inverse in general, and (AB)^{-1}', 'A^{-1} = adj(A) / det(A)\n(AB)^{-1} = B^{-1}A^{-1}, (AB)^{T} = B^{T}A^{T}'],
    ['Determinant of a triangular or diagonal matrix', 'Product of the diagonal entries.'],
    ['Effect of row operations on det', 'Swap two rows: sign flips\nMultiply a row by k: det × k\nAdd a multiple of one row to another: no change\nTwo equal rows (or a zero row): det = 0'],
    ['Symmetric, skew-symmetric, orthogonal matrix', 'Symmetric: A^{T} = A\nSkew-symmetric: A^{T} = −A (diagonal all 0; det = 0 if n is odd)\nOrthogonal: A^{T}A = I, so A^{-1} = A^{T}, det = ±1'],
    ['Trace of a matrix', 'Sum of diagonal entries = sum of eigenvalues.\ntr(AB) = tr(BA)']
  ];
  D['math-systems-of-linear-equations'] = [
    ['Rank of a matrix', 'Number of non-zero rows in row-echelon form = largest order of a non-zero minor.'],
    ['AX = B: when is there a unique solution, infinite solutions, no solution? (n unknowns)', 'rank(A) = rank([A|B]) = n: unique\nrank(A) = rank([A|B]) < n: infinitely many\nrank(A) ≠ rank([A|B]): no solution (inconsistent)'],
    ['Homogeneous system AX = 0', 'Always consistent (X = 0).\nNon-trivial solution exists only if det(A) = 0 (rank < n).\nNumber of free variables = n − rank.'],
    ['Cramer’s rule', 'x_{i} = det(A_{i}) / det(A), where A_{i} is A with column i replaced by B. Needs det(A) ≠ 0.'],
    ['Square system with det(A) ≠ 0', 'Unique solution X = A^{-1}B. (det(A) = 0 means either none or infinitely many.)']
  ];
  D['math-eigenvalues-eigenvectors'] = [
    ['Characteristic equation', 'det(A − λI) = 0. Its roots are the eigenvalues; for each λ, (A − λI)x = 0 gives the eigenvectors.'],
    ['Sum and product of eigenvalues', 'Sum = trace(A)\nProduct = det(A)\nSo A is singular if any eigenvalue is 0.'],
    ['Eigenvalues of A^{-1}, A^{k}, kA, A + kI, A^{T}', 'A^{-1}: 1/λ\nA^{k}: λ^{k}\nkA: kλ\nA + kI: λ + k\nA^{T}: same λ'],
    ['Eigenvalues of a triangular matrix', 'The diagonal entries.'],
    ['Eigenvalues of symmetric, skew-symmetric, orthogonal matrices', 'Real symmetric: all real; eigenvectors of distinct λ are orthogonal\nSkew-symmetric: zero or purely imaginary\nOrthogonal: |λ| = 1'],
    ['Cayley–Hamilton theorem', 'Every square matrix satisfies its own characteristic equation. Used to find A^{-1} or high powers of A.'],
    ['2×2 shortcut: λ^{2} − ? λ + ? = 0', 'λ^{2} − (trace)λ + det = 0']
  ];
  D['math-limits-continuity-differentiability'] = [
    ['L’Hôpital’s rule', 'For 0/0 or ∞/∞ forms: lim f/g = lim f′/g′ (repeat if still indeterminate).'],
    ['Standard limits', 'lim(x→0) sin x / x = 1\nlim(x→0) (1 + x)^{1/x} = e\nlim(x→0) (e^{x} − 1)/x = 1\nlim(x→0) (a^{x} − 1)/x = ln a\nlim(x→∞) (1 + 1/x)^{x} = e'],
    ['Continuity at x = a', 'Left limit = right limit = f(a).'],
    ['Differentiability at x = a', 'Left derivative = right derivative. Differentiable ⇒ continuous, not the other way round (e.g. |x| at 0 is continuous, not differentiable).'],
    ['Rolle’s and Mean Value theorems', 'Rolle: f continuous on [a,b], differentiable on (a,b), f(a) = f(b) ⇒ f′(c) = 0 for some c.\nMVT: f′(c) = (f(b) − f(a)) / (b − a).'],
    ['Common derivatives', 'd/dx x^{n} = n x^{n−1}\nd/dx e^{ax} = a e^{ax}\nd/dx ln x = 1/x\nd/dx sin x = cos x, d/dx cos x = −sin x\nd/dx a^{x} = a^{x} ln a']
  ];
  D['math-partial-derivatives-optimisation'] = [
    ['Maxima and minima of f(x): tests', 'f′(x) = 0 at stationary point.\nf″ < 0: maximum, f″ > 0: minimum, f″ = 0: test further.'],
    ['Maxima/minima of f(x, y)', 'Set f_{x} = f_{y} = 0. With r = f_{xx}, s = f_{xy}, t = f_{yy}:\nrt − s^{2} > 0 and r < 0: max\nrt − s^{2} > 0 and r > 0: min\nrt − s^{2} < 0: saddle point\n= 0: no conclusion'],
    ['Euler’s theorem for homogeneous functions', 'If f is homogeneous of degree n: x·f_{x} + y·f_{y} = n·f'],
    ['Total derivative / chain rule', 'df = f_{x} dx + f_{y} dy\ndz/dt = f_{x}·dx/dt + f_{y}·dy/dt'],
    ['Lagrange multipliers', 'Optimise f subject to g = 0: solve ∇f = λ∇g together with g = 0.']
  ];
  D['math-sequences-series'] = [
    ['Arithmetic and geometric series sums', 'AP: S_{n} = n/2 · (2a + (n − 1)d)\nGP: S_{n} = a(1 − r^{n})/(1 − r); infinite GP (|r| < 1): a/(1 − r)'],
    ['p-series Σ 1/n^{p}', 'Converges if p > 1, diverges if p ≤ 1 (harmonic series p = 1 diverges).'],
    ['Ratio test', 'L = lim |a_{n+1}/a_{n}|. L < 1 converges, L > 1 diverges, L = 1 no conclusion.'],
    ['Taylor series of f(x) about a', 'f(x) = f(a) + f′(a)(x − a) + f″(a)(x − a)^{2}/2! + …\nMaclaurin: a = 0'],
    ['Maclaurin series of e^{x}, sin x, cos x, ln(1 + x)', 'e^{x} = 1 + x + x^{2}/2! + x^{3}/3! + …\nsin x = x − x^{3}/3! + x^{5}/5! − …\ncos x = 1 − x^{2}/2! + x^{4}/4! − …\nln(1 + x) = x − x^{2}/2 + x^{3}/3 − … (|x| < 1)'],
    ['Necessary condition for Σ a_{n} to converge', 'a_{n} → 0. (Not sufficient: 1/n → 0 but Σ 1/n diverges.)']
  ];
  D['math-gradient-divergence-curl'] = [
    ['Gradient of a scalar field φ', '∇φ = (∂φ/∂x) i + (∂φ/∂y) j + (∂φ/∂z) k. Points along the steepest increase; normal to the level surface.'],
    ['Directional derivative of φ along unit vector a', '∇φ · â. Maximum value = |∇φ|.'],
    ['Divergence and solenoidal field', '∇·F = ∂F_{x}/∂x + ∂F_{y}/∂y + ∂F_{z}/∂z\nSolenoidal (incompressible): ∇·F = 0'],
    ['Curl and irrotational field', '∇×F (determinant of i j k / ∂x ∂y ∂z / F_{x} F_{y} F_{z})\nIrrotational: ∇×F = 0 (then F = ∇φ)'],
    ['Identities: curl of grad, div of curl', '∇×(∇φ) = 0\n∇·(∇×F) = 0\n∇·(∇φ) = ∇^{2}φ (Laplacian)'],
    ['Gauss divergence and Stokes theorems', 'Gauss: ∬ F·n dS = ∭ ∇·F dV\nStokes: ∮ F·dr = ∬ (∇×F)·n dS']
  ];
  D['math-first-order-odes'] = [
    ['Variable separable ODE', 'dy/dx = f(x)g(y) ⇒ ∫ dy/g(y) = ∫ f(x) dx + C'],
    ['Linear first-order ODE', 'dy/dx + P(x)y = Q(x)\nIntegrating factor IF = e^{∫P dx}\ny·IF = ∫ Q·IF dx + C'],
    ['Exact ODE M dx + N dy = 0', 'Exact if ∂M/∂y = ∂N/∂x. Solution: ∫M dx (y constant) + ∫(terms of N without x) dy = C'],
    ['Bernoulli equation', 'dy/dx + Py = Q y^{n}. Put v = y^{1−n} to make it linear.'],
    ['Exponential growth/decay (first-order kinetics)', 'dN/dt = kN ⇒ N = N_{0}e^{kt}\nHalf-life (decay, rate k): t_{1/2} = ln2 / k = 0.693/k'],
    ['Order and degree of an ODE', 'Order: highest derivative.\nDegree: power of the highest derivative after clearing radicals/fractions.']
  ];
  D['math-higher-order-linear-odes'] = [
    ['Auxiliary equation for ay″ + by′ + cy = 0', 'am^{2} + bm + c = 0\nReal distinct m_{1}, m_{2}: y = C_{1}e^{m1 x} + C_{2}e^{m2 x}\nRepeated m: y = (C_{1} + C_{2}x)e^{mx}\nComplex α ± iβ: y = e^{αx}(C_{1}cos βx + C_{2}sin βx)'],
    ['General solution of a non-homogeneous linear ODE', 'y = complementary function (CF) + particular integral (PI).'],
    ['PI for e^{ax} on the right side', 'PI = e^{ax}/f(a), if f(a) ≠ 0. If f(a) = 0, multiply by x and differentiate f: x e^{ax}/f′(a).'],
    ['PI for sin ax or cos ax', 'Replace D^{2} by −a^{2} in f(D) (needs f(−a^{2}) ≠ 0).']
  ];
  D['math-cauchy-euler-equations'] = [
    ['Cauchy–Euler equation form', 'x^{2}y″ + a x y′ + b y = f(x)'],
    ['How to solve Cauchy–Euler', 'Put x = e^{t} (t = ln x): x y′ = Dy, x^{2}y″ = D(D − 1)y, D = d/dt. It becomes constant-coefficient.'],
    ['Trial solution for homogeneous Cauchy–Euler', 'y = x^{m}: m(m − 1) + a m + b = 0.\nRepeated root m: y = (C_{1} + C_{2} ln x) x^{m}']
  ];
  D['math-laplace-transforms'] = [
    ['Definition of Laplace transform', 'L{f(t)} = F(s) = ∫_{0}^{∞} e^{−st} f(t) dt'],
    ['Laplace of 1, t^{n}, e^{at}, sin at, cos at', '1 → 1/s\nt^{n} → n!/s^{n+1}\ne^{at} → 1/(s − a)\nsin at → a/(s^{2} + a^{2})\ncos at → s/(s^{2} + a^{2})'],
    ['First shifting theorem', 'L{e^{at}f(t)} = F(s − a)'],
    ['Laplace of derivatives', 'L{f′} = sF(s) − f(0)\nL{f″} = s^{2}F(s) − s f(0) − f′(0)'],
    ['Laplace of an integral, and of t·f(t)', 'L{∫_{0}^{t} f dτ} = F(s)/s\nL{t f(t)} = −dF/ds'],
    ['Initial and final value theorems', 'f(0⁺) = lim(s→∞) sF(s)\nf(∞) = lim(s→0) sF(s) (if f settles)'],
    ['Unit step and impulse', 'L{u(t − a)} = e^{−as}/s\nL{δ(t)} = 1']
  ];
  D['math-mean-median-mode-spread'] = [
    ['Mean, median, mode', 'Mean: Σx/n\nMedian: middle value of sorted data (average of two middle values if n even)\nMode: most frequent value'],
    ['Empirical relation for moderately skewed data', 'Mode ≈ 3 Median − 2 Mean'],
    ['Variance and standard deviation', 'Population: σ^{2} = Σ(x − μ)^{2}/N\nSample: s^{2} = Σ(x − x̄)^{2}/(n − 1)\nσ^{2} = E[x^{2}] − (E[x])^{2}'],
    ['Effect of y = ax + b on mean and SD', 'Mean: a·x̄ + b\nSD: |a|·σ (adding b changes nothing)\nVariance: a^{2}σ^{2}'],
    ['Coefficient of variation', 'CV = σ / mean × 100%. Compares spread of data with different units or means.']
  ];
  D['math-random-variables'] = [
    ['Discrete random variable: mean and variance', 'E[X] = Σ x·p(x)\nVar(X) = Σ x^{2}p(x) − (E[X])^{2}'],
    ['Continuous random variable: PDF conditions', 'f(x) ≥ 0 and ∫ f(x) dx = 1 over the whole range.\nP(a < X < b) = ∫_{a}^{b} f(x) dx'],
    ['Properties of expectation and variance', 'E[aX + b] = aE[X] + b\nVar(aX + b) = a^{2}Var(X)\nIndependent X, Y: Var(X ± Y) = Var X + Var Y'],
    ['Uniform distribution on (a, b)', 'f = 1/(b − a). Mean (a + b)/2, variance (b − a)^{2}/12'],
    ['Exponential distribution (rate λ)', 'f = λe^{−λx}. Mean 1/λ, variance 1/λ^{2}. Memoryless.']
  ];
  D['math-binomial-poisson-normal'] = [
    ['Binomial distribution', 'P(X = r) = ^{n}C_{r} p^{r} q^{n−r}, q = 1 − p\nMean np, variance npq'],
    ['Poisson distribution', 'P(X = r) = e^{−λ}λ^{r}/r!\nMean = variance = λ\nLimit of binomial when n large, p small, λ = np'],
    ['Normal distribution: standard form', 'z = (x − μ)/σ. Symmetric bell curve; mean = median = mode.'],
    ['68–95–99.7 rule', 'Within μ ± 1σ: 68.3%\nμ ± 2σ: 95.4%\nμ ± 3σ: 99.7%'],
    ['Probability of at least one success in n trials', '1 − q^{n} (q = probability of failure in one trial).'],
    ['When is binomial approximated by normal?', 'n large with np and nq both ≥ 5 (roughly): μ = np, σ = √(npq).']
  ];
  D['math-correlation-regression'] = [
    ['Pearson correlation coefficient r', 'r = cov(x, y)/(σ_{x}σ_{y}), −1 ≤ r ≤ 1. r = 0: no linear relation.'],
    ['Regression line of y on x', 'y − ȳ = b_{yx}(x − x̄), b_{yx} = r σ_{y}/σ_{x} = cov(x,y)/σ_{x}^{2}'],
    ['Link between the two regression coefficients', 'r^{2} = b_{yx}·b_{xy}; r has the same sign as both. Both lines pass through (x̄, ȳ).'],
    ['Coefficient of determination R^{2}', 'Fraction of the variance in y explained by the regression. For a straight line, R^{2} = r^{2}.']
  ];
  D['math-bayesian-statistics'] = [
    ['Bayes’ theorem', 'P(A|B) = P(B|A)·P(A) / P(B)'],
    ['Total probability theorem', 'P(B) = Σ P(B|A_{i})P(A_{i}) over a partition A_{1}, A_{2}, …'],
    ['Prior, likelihood, posterior', 'Posterior ∝ likelihood × prior. Prior = belief before data; posterior = belief after the data.'],
    ['Diagnostic test: sensitivity, specificity', 'Sensitivity = P(test + | disease)\nSpecificity = P(test − | no disease)\nP(disease | +) needs Bayes with prevalence as the prior.']
  ];
  D['math-solving-equations-numerically'] = [
    ['Newton–Raphson formula', 'x_{n+1} = x_{n} − f(x_{n})/f′(x_{n}). Quadratic convergence; fails if f′ ≈ 0.'],
    ['Bisection method', 'If f(a)f(b) < 0, root in (a, b); halve the interval each step. Linear convergence, always converges. After n steps error ≤ (b − a)/2^{n}.'],
    ['Secant and regula falsi', 'x_{2} = x_{1} − f(x_{1})(x_{1} − x_{0})/(f(x_{1}) − f(x_{0})). Regula falsi keeps the root bracketed.'],
    ['Newton–Raphson for √N', 'x_{n+1} = (x_{n} + N/x_{n})/2']
  ];
  D['math-trapezoidal-simpson-s-rules'] = [
    ['Trapezoidal rule', '∫ ≈ (h/2)[y_{0} + 2(y_{1} + … + y_{n−1}) + y_{n}]\nExact for straight lines; error O(h^{2}).'],
    ['Simpson’s 1/3 rule', '∫ ≈ (h/3)[y_{0} + 4(odd ordinates) + 2(even ordinates) + y_{n}]\nn must be EVEN. Exact up to cubics; error O(h^{4}).'],
    ['Simpson’s 3/8 rule', '∫ ≈ (3h/8)[y_{0} + 3y_{1} + 3y_{2} + 2y_{3} + 3y_{4} + … + y_{n}]\nn must be a multiple of 3.'],
    ['Step size h', 'h = (b − a)/n, n = number of intervals (ordinates = n + 1).']
  ];
  D['math-single-step-ode-methods'] = [
    ['Euler’s method', 'y_{n+1} = y_{n} + h f(x_{n}, y_{n}). First order; error per step O(h^{2}).'],
    ['Modified Euler (Heun)', 'Predictor y* = y_{n} + h f(x_{n}, y_{n})\ny_{n+1} = y_{n} + (h/2)[f(x_{n}, y_{n}) + f(x_{n+1}, y*)]'],
    ['Runge–Kutta 4th order', 'k_{1} = h f(x, y), k_{2} = h f(x + h/2, y + k_{1}/2)\nk_{3} = h f(x + h/2, y + k_{2}/2), k_{4} = h f(x + h, y + k_{3})\ny_{n+1} = y_{n} + (k_{1} + 2k_{2} + 2k_{3} + k_{4})/6']
  ];
})(self.DECK = self.DECK || {});
