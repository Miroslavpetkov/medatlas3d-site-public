# Molecules close up („Отблизо: молекулата“) — sources and licence

The surfaces in this folder (`<id>.bin`) are made by `scripts/molecules.py` from entries of the
Protein Data Bank, downloaded from RCSB PDB (https://www.rcsb.org). PDB data are free of all
copyright restrictions: **CC0 1.0** (https://www.rcsb.org/pages/usage-policy). Commercial use is
allowed. The PDB asks that the entry and its paper be cited; they are below.

Each surface is a smooth Gaussian surface of the heavy atoms of one chain (or group of chains, or a
ligand) of the entry's biological assembly, simplified for phones. Colours are chosen for the picture.

| File | PDB | What it shows | Primary citation |
| --- | --- | --- | --- |
| hemoglobin.bin | [2HHB](https://www.rcsb.org/structure/2HHB) | Human deoxyhaemoglobin (α₂β₂ with 4 haems) | Fermi G., Perutz M.F., Shaanan B., Fourme R. *The crystal structure of human deoxyhaemoglobin at 1.74 Å resolution.* J. Mol. Biol. 1984; 175: 159–174. doi:10.1016/0022-2836(84)90472-8 |
| actomyosin.bin | [5H53](https://www.rcsb.org/structure/5H53) | Rabbit skeletal muscle myosin head on two actins (rigor) | Fujii T., Namba K. *Structure of actomyosin rigour complex at 5.2 Å resolution and insights into the ATPase cycle mechanism.* Nat. Commun. 2017; 8: 13969. doi:10.1038/ncomms13969 |
| nak-pump.bin | [3KDP](https://www.rcsb.org/structure/3KDP) | Pig Na⁺,K⁺-ATPase (α, β, γ) | Morth J.P. et al. *Crystal structure of the sodium–potassium pump.* Nature 2007; 450: 1043–1049. doi:10.1038/nature06419 |
| nav.bin | [6AGF](https://www.rcsb.org/structure/6AGF) | Human Naᵥ1.4 with β1 | Pan X. et al. *Structure of the human voltage-gated sodium channel Naᵥ1.4 in complex with β1.* Science 2018; 362: eaau2486. doi:10.1126/science.aau2486 |
| igg.bin | [1IGT](https://www.rcsb.org/structure/1IGT) | Intact mouse IgG2a antibody | Harris L.J., Larson S.B., Hasel K.W., McPherson A. *Refined structure of an intact IgG2a monoclonal antibody.* Biochemistry 1997; 36: 1581–1597. doi:10.1021/bi962514+ |
| insulin.bin | [4INS](https://www.rcsb.org/structure/4INS) | Pig insulin hexamer with zinc (assembly 3) | Baker E.N. et al. *The structure of 2Zn pig insulin crystals at 1.5 Å resolution.* Phil. Trans. R. Soc. Lond. B 1988; 319: 369–456. |
| insulin-receptor.bin | [6SOF](https://www.rcsb.org/structure/6SOF) | Human insulin receptor ectodomain with 4 insulins | Gutmann T. et al. *Cryo-EM structure of the complete and ligand-saturated insulin receptor ectodomain.* J. Cell Biol. 2020; 219: e201907210. doi:10.1083/jcb.201907210 |
| spike-ace2.bin | [7A94](https://www.rcsb.org/structure/7A94) | SARS-CoV-2 spike trimer with one ACE2 | Benton D.J. et al. *Receptor binding and priming of the spike protein of SARS-CoV-2 for membrane fusion.* Nature 2020; 588: 327–330. doi:10.1038/s41586-020-2772-0 |
| dna.bin | [1BNA](https://www.rcsb.org/structure/1BNA) | B-DNA dodecamer (Dickerson–Drew) | Drew H.R. et al. *Structure of a B-DNA dodecamer: conformation and dynamics.* Proc. Natl. Acad. Sci. USA 1981; 78: 2179–2183. doi:10.1073/pnas.78.4.2179 |

PDB itself: Berman H.M. et al. *The Protein Data Bank.* Nucleic Acids Res. 2000; 28: 235–242.

The text shown with each molecule is from the project's textbooks (see the header of `src/mol/molecules.ts`).
