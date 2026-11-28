/*
 * Edit your publication list here. Duplicate one object to add a paper.
 * Keep each field in quotes (except year), and put a comma between objects.
 * topic must be "sampling", "inference", or "probability" for the filters.
 * authors lists your coauthors; the page adds the word "With".
 * url should be the paper's full https:// address.
 *
 * Checked 28 November 2026 against https://sites.google.com/view/hoangson-tran
 * and the linked arXiv, NeurIPS, and Springer publication records.
 * Acceptance/venue labels for NeurIPS 2026 and Annals of Applied Probability
 * follow the author's homepage. Other bibliographic details follow the papers.
 */
window.PUBLICATIONS = [
  {
    year: 2026,
    type: "NeurIPS",
    title: "State-of-art minibatches via novel DPP kernels: discretization, wavelets, and rough objectives",
    authors: "Pranav Gupta, Rémi Bardenet, and Subhroshekhar Ghosh",
    summary: "Wavelet kernels and a discretization method for minibatch and coreset sampling, with variance bounds that adapt to objective regularity.",
    topic: "sampling",
    url: "https://arxiv.org/abs/2605.13127",
    linkLabel: "arXiv"
  },
  {
    year: 2026,
    type: "NeurIPS",
    title: "Beyond worst-case coreset bounds for k-clustering via determinantal sampling",
    authors: "Diptarka Chakraborty, Satyaki Mukherjee, and Gaurav Vallabhdas Revankar",
    summary: "Determinantal sampling yields smaller clustering coresets under assumptions on the underlying data distribution.",
    topic: "sampling",
    url: "https://arxiv.org/abs/2609.06394",
    linkLabel: "arXiv"
  },
  {
    year: 2026,
    type: "Annals of Applied Probability · Accepted",
    title: "Gaussian fluctuations for spin systems and point processes: near-optimal rates via quantitative Marcinkiewicz's theorem",
    authors: "Tien-Cuong Dinh, Subhroshekhar Ghosh, and Manh-Hung Tran",
    summary: "Quantitative central limit theorems for spin systems and correlated point processes through a local nonvanishing condition on characteristic functions.",
    topic: "probability",
    url: "https://arxiv.org/abs/2107.08469",
    linkLabel: "arXiv"
  },
  {
    year: 2026,
    type: "Indian Journal of Pure and Applied Mathematics",
    title: "Negative dependence as a toolbox for machine learning: review and new developments",
    authors: "Vladimir Petrovic, Rémi Bardenet, and Subhroshekhar Ghosh",
    summary: "A review of negative dependence in machine learning, with new results on determinantal representations of neural networks.",
    topic: "sampling",
    url: "https://link.springer.com/article/10.1007/s13226-026-01072-9",
    linkLabel: "Journal"
  },
  {
    year: 2026,
    type: "Preprint",
    title: "Sampling with graph wavelet kernels: optimality and adaptivity to regularity and geometry",
    authors: "Pranav Gupta and Subhroshekhar Ghosh",
    summary: "Wavelet-based determinantal samplers on manifolds and geometric graphs, with approximation rates governed by intrinsic dimension and observable regularity.",
    topic: "sampling",
    url: "https://arxiv.org/abs/2611.29992",
    linkLabel: "arXiv"
  },
  {
    year: 2026,
    type: "Preprint",
    title: "Determinantal sampling on general spaces: fast approximation via diffusion geometry",
    authors: "Pranav Gupta and Subhroshekhar Ghosh",
    summary: "Spectral determinantal sampling on manifolds, graphs, and networks through diffusion operators, Dirichlet forms, and spectral growth.",
    topic: "sampling",
    url: "https://arxiv.org/abs/2607.06644",
    linkLabel: "arXiv"
  },
  {
    year: 2026,
    type: "Preprint",
    title: "Gaussian mixtures and non-parametric likelihoods through the lens of statistical mechanics",
    authors: "Subhroshekhar Ghosh, Adityanand Guntuboyina, and Satyaki Mukherjee",
    summary: "Stability and Kullback–Leibler error guarantees for nonparametric maximum likelihood estimation of Gaussian mixture densities.",
    topic: "inference",
    url: "https://arxiv.org/abs/2603.23196",
    linkLabel: "arXiv"
  },
  {
    year: 2024,
    type: "NeurIPS · Spotlight",
    title: "Small coresets via negative dependence: DPPs, linear statistics, and concentration",
    authors: "Rémi Bardenet, Subhroshekhar Ghosh, and Hugo Simon-Onfroy",
    summary: "Concentration for determinantal linear statistics gives coreset guarantees that improve on independent sampling in the studied setting.",
    topic: "sampling",
    url: "https://papers.nips.cc/paper_files/paper/2024/hash/997089469acbeb410405e43f0011be1f-Abstract-Conference.html",
    linkLabel: "Paper"
  },
  {
    year: 2024,
    type: "Journal of Statistical Physics",
    title: "Learning networks from Gaussian graphical models and Gaussian free fields",
    authors: "Subhro Ghosh, Soumendu Sundar Mukherjee, and Ujan Gangopadhyay",
    summary: "Fourier-based estimation of a weighted network's Laplacian from repeated Gaussian free field measurements, with quantitative recovery guarantees.",
    topic: "inference",
    url: "https://link.springer.com/article/10.1007/s10955-024-03257-0",
    linkLabel: "Journal"
  }
];
