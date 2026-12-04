// Central config — edit these as real values become available.

export const SITE = {
  title: 'MELA',
  full: 'Mouse Embryonic Lineage Atlas',
  tagline: 'A cell fate map of mammalian embryogenesis',
  // Data-exploration tool (public).
  exploreUrl: 'https://mela.explorer.wi.mit.edu',
  // Concept DOI (always resolves to the latest version)
  zenodoRecordUrl: 'https://doi.org/10.5281/zenodo.19892784',
  zenodoDoi: '10.5281/zenodo.19892784',
  // Direct file downloads need the version-specific record (the concept record 404s on /files/)
  zenodoFilesUrl: 'https://zenodo.org/records/23088914',
  githubUrl: 'https://github.com/jweissmanlab/mela-website',
  paperUrl: 'https://www.cell.com/cell/fulltext/S0092-8674(26)01196-7',
  contactEmail: 'wcolgan@wi.mit.edu',
};

// key figures for the Home stat tiles
export const STATS = [
  { value: '>1.4M', label: 'cells profiled' },
  { value: '16', label: 'mouse embryos' },
  { value: 'E7.5–E10.0', label: 'staged in half-day steps' },
  { value: '~75%', label: 'of cell divisions resolved' },
];

// nav — base is prepended automatically by withBase()
export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/explore', label: 'Explore' },
  { href: '/linkage', label: 'Linkage' },
  { href: '/fate', label: 'Fate' },
  { href: '/celltypes', label: 'Cell types' },
  { href: '/programs', label: 'Gene programs' },
  { href: '/download', label: 'Download' },
];

// Citation — Cell 189(22):7154–7176.e20 (doi:10.1016/j.cell.2026.09.050).
// Preprint: bioRxiv doi:10.64898/2026.05.07.722278.
export const CITATION = {
  authors:
    'Colgan WN, Koblan LW, Villagrana J, Hou T-CJ, Wang M, Gowri G, Chandler W, Sepulveda LA, Ciftci D, Smolyar K, Yost KE, Young A, Wittler L, Markoulaki S, Loh KM, Zhuang X, Yosef N, Smith ZD, Weissman JS',
  title:
    'Comprehensive lineage tracing maps the landscape of cell fate decisions in mouse embryogenesis',
  journal: 'Cell',
  year: '2026',
  volume: '189',
  issue: '22',
  pages: '7154–7176.e20',
  doi: '10.1016/j.cell.2026.09.050',
  url: 'https://www.cell.com/cell/fulltext/S0092-8674(26)01196-7',
};
