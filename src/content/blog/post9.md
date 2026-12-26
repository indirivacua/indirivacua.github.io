---
title: "Humans Correct Their Judgments Through Debate, but Weaker AI Models Do Not"
description: >
  This paper tests whether AI debate can lead judges to the truth despite their prior beliefs. Debate raises accuracy for human judges, while a single-expert consultancy baseline does not. For weaker language models acting as judges the results are mixed, and debate can even reduce accuracy, which raises concerns about fully automated oversight.
pubDate: "Oct 20 2026"
heroImage: "/assets/debatejudges.png"
badge: "Conference paper"
tags: ["AI Debate", "Scalable Oversight", "AI Safety", "Human Evaluation", "Large Language Models", "Alignment"]
authors: ["María Victoria Carro", "Denise Alejandra Mester", "Facundo Nieto", "Oscar Agustín Stanchi", "Guido Ernesto Bergman", "Giovanni Franco Gabriel Marraffini", "Trinidad Borrell", "Guido Freire", "Joaquín Salvador Machulsky", "Mario Alejandro Leiva", "Ana López", "Nicolás Spinelli", "Luca Nicolás Forziati Gangi", "Eitan Sprejer", "Federico Barrera-Lemarchand", "Gerardo Simari", "María Vanina Martínez"]
award_name: "Poster @ NeurIPS 2026"
---

## Abstract

How can we effectively oversee AI systems that surpass human intelligence? AI Safety via Debate proposes that two AI systems argue opposing positions and a judge, either a human or a weaker model, decides which is correct. By facilitating supervisors in providing high-quality training signals, debate aims to encourage truthful and safe behavior from AI systems whose capabilities exceed our own. However, human judgment is not neutral: people often rely on biases which advanced AI systems may learn to exploit. Drawing on insights from collective intelligence and social cognition, this paper investigates whether debate can guide human and LLM supervisors toward the truth despite their prior beliefs. We evaluate several protocol configurations. We also explore setups inspired by the wisdom of the crowd such as the number and diversity of judges, as well as interaction mechanisms including deliberation and voting. Overall, we find that debate increases accuracy relative to prior beliefs for human judges, whereas the consultancy baseline, in which a single expert argues for one answer, does not. For weaker language models, however, the results are mixed: debate provides no comparable gains in most settings and can even reduce accuracy. Among multi-judge protocols, weighted voting produces the highest accuracy for human supervisors, whereas for LLMs none of them significantly improves group accuracy, even as the number of judges increases. Notably, the behavior of minority judges in non-diverse deliberation protocols suggests that, under symmetric settings, incorrect positions could be more persuasive than correct ones. These findings support debate as a viable path toward scalable human oversight, but cast doubt on its benefits for weaker AI supervisors, raising concerns about fully automated training and control pipelines in high-stakes settings.

<div class="mt-8">
    <a class="btn" href="https://arxiv.org/abs/2610.28539" target="_blank"> Full paper</a>
    <span style="margin:10px"></span>
    <a class="btn" href="https://fair-ialab-uba.github.io/Debate-NeurIPS26/" target="_blank"> Project page</a>
    <span style="margin:10px"></span>
    <a class="btn" href="https://github.com/FAIR-IALAB-UBA/Debate-NeurIPS26" target="_blank"> Code on GitHub</a>
</div>

## Citation

```bibtex
@inproceedings{carro2026humans,
  title={Humans Correct Their Judgments Through Debate, but Weaker AI Models Do Not},
  author={Carro, Maria Victoria and Mester, Denise Alejandra and Nieto, Facundo and Stanchi, Oscar Agustin and Bergman, Guido Ernesto and Marraffini, Giovanni Franco Gabriel and Borrell, Trinidad and Freire, Guido and Machulsky, Joaquin Salvador and Leiva, Mario Alejandro and Lopez, Ana and Spinelli, Nicolas and Gangi, Luca Nicolas Forziati and Sprejer, Eitan and Lemarchand, Federico Barrera and Simari, Gerardo and Martinez, Maria Vanina},
  booktitle={Advances in Neural Information Processing Systems (NeurIPS 2026)},
  year={2026}
}
```
