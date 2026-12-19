---
permalink: /
title: ""
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

{% assign cv = site.data.cv %}
{% assign dexforce = cv.work | where: 'company', 'DexForce Technology Co., Ltd.' | first %}
{% assign embodichain = cv.projects | where: 'url', 'https://github.com/DexForce/EmbodiChain' | first %}
{% assign embodichain_paper = embodichain.links | where: 'label', 'Paper' | first %}
{% assign open3d = cv.projects | where: 'name', 'Open3D' | first %}

<div class="intro">
  <div class="intro-photo">
    <img src="images/dyc.png" alt="Yueci Deng">
  </div>
  <div class="intro-bio">
    <h1 class="intro-name">Yueci Deng (邓岳慈)</h1>
    <p class="intro-affil">Ph.D. Student, School of Data Science, CUHK-SZ</p>
    <p class="intro-text">I am a Ph.D. student at the Chinese University of Hong Kong, Shenzhen (CUHK-SZ), supervised by Prof. <a href="http://kuijia.site/">Kui Jia</a>.</p>
    <p class="intro-text">Previously, I led the core engine team at <a href="https://en.dexforce.com/core.html">DexForce Technology</a> ({{ dexforce.dateLabel | escape }}), directing the development of <a href="https://dexforce.com/products/DexVerse">DexVerse</a>, a physical intelligence engine built around generative simulation. My work included building infrastructure for robot simulation, synthetic data generation, and model training and deployment. I hold an M.Sc. in Signal Processing from NTU, Singapore, and joint B.Eng. degrees from UESTC and the University of Glasgow, with First Class Honours from Glasgow.</p>
    <div class="intro-links">
      <a href="mailto:yuecideng@link.cuhk.edu.cn"><i class="fas fa-envelope"></i> Email</a>
      <a href="https://scholar.google.com/citations?user=URHu9IUAAAAJ"><i class="ai ai-google-scholar"></i> Scholar</a>
      <a href="https://github.com/yuecideng"><i class="fab fa-github"></i> GitHub</a>
      <a href="{{ '/cv/' | relative_url }}"><i class="fas fa-file-alt" aria-hidden="true"></i> CV</a>
      <a href="{{ '/files/cv.pdf' | relative_url }}" download><i class="fas fa-file-pdf" aria-hidden="true"></i> PDF CV</a>
    </div>
  </div>
</div>

<section class="research-agenda-section" markdown="1">

## Research {#research}

<p class="research-summary">I build high-performance, scalable systems that connect generative worlds, hybrid simulation, and Sim2Real learning, enabling embodied agents to continually learn from their own rollouts in both simulated and real-world environments.</p>

<ul class="research-focus">
  <li><strong>Systems</strong> — high-performance, heterogeneous, GPU-accelerated simulation and scalable data-generation and training infrastructure</li>
  <li><strong>Simulation</strong> — generative, neural, and differentiable simulation for robot learning</li>
  <li><strong>Embodied intelligence</strong> — physics-structured models, Sim2Real transfer, and online and continual learning</li>
</ul>

{% include research-architecture.html %}

</section>


{% include resume-overview.html %}

## Collaborations & Opportunities

I welcome research or open source project collaborations on Embodied Intelligence and Simulation Infrastructure. If you're interested in joint projects, code sharing, student internships, or industry partnerships, please contact me at <a href="mailto:yuecideng@link.cuhk.edu.cn">yuecideng@link.cuhk.edu.cn</a>.

<section class="research-section research-projects-section" markdown="1">

## Projects {#projects}

<div class="project-list" aria-label="Research projects">
<article class="research-row project-row">
  <div class="card-image embodichain-architecture">
    <a href="{{ '/images/embodichain-architecture-animated.svg' | relative_url }}" aria-label="View the full-size EmbodiChain architecture">
      <img src="{{ '/images/embodichain-architecture-animated.svg' | relative_url }}" alt="EmbodiChain architecture, from simulation and task execution to robot learning, deployment, and evaluation" width="1688" height="1028">
    </a>
  </div>
  <div class="card-content">
    <h3 class="card-title"><a href="{{ embodichain.url | escape }}" class="papertitle">{{ embodichain.name | escape }}</a></h3>
    <div class="card-links">
      <a href="{{ embodichain_paper.url | escape }}"><i class="fas fa-file-alt" aria-hidden="true"></i> Paper</a> |
      <a href="https://dexforce.github.io/embodichain-site/en/"><i class="fas fa-globe" aria-hidden="true"></i> Website</a> | <a href="https://github.com/DexForce/EmbodiChain"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
    </div>
    <div class="card-authors"><strong>{{ embodichain.role | escape }}</strong></div>
    <p class="card-desc">{{ embodichain.summary | escape | markdownify | remove: '<p>' | remove: '</p>' | strip }}</p>
  </div>
</article>

<article class="research-row project-row">
  <div class="card-image">
    <img src="images/open3d.png" alt="Open3D">
  </div>
  <div class="card-content">
    <h3 class="card-title"><a href="https://www.open3d.org/" class="papertitle">Open3D: A Modern Library for 3D Data Processing</a></h3>
    <div class="card-links">
      <a href="https://www.open3d.org/"><i class="fas fa-globe" aria-hidden="true"></i> Website</a> | <a href="https://github.com/isl-org/Open3D"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
    </div>
    <div class="card-authors"><strong>{{ open3d.role | escape }}</strong> · {{ open3d.dateLabel | escape }}</div>
    <p class="card-desc">{{ open3d.summary | escape }}</p>
  </div>
</article>
</div>

</section>

<section class="research-section research-publications-section" markdown="1">

## Publications {#publications}

<div id="pub-filter-bar">
  <button class="pub-filter-btn active" data-filter="all" aria-pressed="true">All</button>
  <button class="pub-filter-btn" data-filter="2026" aria-pressed="false">2026</button>
  <button class="pub-filter-btn" data-filter="2025" aria-pressed="false">2025</button>
  <button class="pub-filter-btn" data-filter="position" aria-pressed="false">Position Papers</button>
</div>

<p class="publication-author-legend"><sup>*</sup> Equal contribution; <sup>†</sup> Corresponding author</p>

<div class="publication-list" aria-label="Selected publications">
<article class="research-row publication-row pub-card" data-year="2026">
  <div class="card-image">
    <img src="{{ '/images/research/nmg.webp' | relative_url }}" alt="Franka FR3 and PiPER V100 robot arms executing ordered reaching goals" width="720" height="450" loading="lazy" decoding="async">
  </div>
  <div class="card-content">
    <h3 class="card-title"><a href="https://gs-world.github.io/nmg/" class="papertitle">Neural Motion Generator: Learning Ordered Multi-Goal Motion without Demonstrations</a></h3>
    <div class="card-authors">
      Chen Yang,
      <a href="https://yuecideng.github.io"><strong>Yueci Deng</strong></a>,
      Zhiyuan Hong,
      Xudong Han,
      Jian Chen,
      Jietao Chen,
      <a href="http://kuijia.site/">Kui Jia</a>,
      <a href="http://guiliang.me/">Guiliang Liu</a>
    </div>
    <div class="card-venue venue-pill">arXiv preprint, 2026</div>
    <div class="action-links publication-links">
      <a href="https://arxiv.org/abs/2612.18506" class="action-link"><i class="ai ai-arxiv" aria-hidden="true"></i> arXiv</a>
      <a href="https://gs-world.github.io/nmg/" class="action-link"><i class="fas fa-globe" aria-hidden="true"></i> Project</a>
    </div>
    <p class="card-desc">NMG trains one closed-loop policy per robot arm using analytic policy gradients through differentiable kinematics, enabling reactive execution of ordered joint-space and end-effector goals.</p>
  </div>
</article>

<article class="research-row publication-row pub-card" data-year="2026">
  <div class="card-image">
    <img src="https://robbinw.github.io/DemoFoundry-Web/media/figures/method.webp" alt="DemoFoundry pipeline for pairing recordings, training the renderer, and synthesizing robot demonstrations" loading="lazy" decoding="async">
  </div>
  <div class="card-content">
    <h3 class="card-title"><a href="https://robbinw.github.io/DemoFoundry-Web/" class="papertitle">DemoFoundry: Toward Scalable Photorealistic Robot Data with Coding Agents and Generative Rendering</a></h3>
    <div class="card-authors">
      <a href="https://robbinw.github.io/">Ruixiang Wang</a><sup>*</sup>,
      <a href="https://shinyueyao.github.io/">Xinyue Yao</a><sup>*</sup>,
      <a href="https://shinning-zhou.github.io/">Xuanning Zhou</a><sup>*</sup>,
      <a href="https://yuecideng.github.io"><strong>Yueci Deng</strong></a>,
      <a href="https://yysu.site/">Yongyi Su</a><sup>†</sup>,
      <a href="http://kuijia.site/">Kui Jia</a>
    </div>
    <div class="card-venue venue-pill">arXiv preprint, 2026</div>
    <div class="action-links publication-links">
      <a href="https://arxiv.org/abs/2611.34671" class="action-link"><i class="ai ai-arxiv" aria-hidden="true"></i> arXiv</a>
      <a href="https://robbinw.github.io/DemoFoundry-Web/" class="action-link"><i class="fas fa-globe" aria-hidden="true"></i> Project</a>
      <a href="https://github.com/RobbinW/DemoFoundry" class="action-link"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
      <a href="https://huggingface.co/datasets/RobbinWang123/DemoFoundry" class="action-link"><i class="fas fa-database" aria-hidden="true"></i> Dataset</a>
    </div>
    <p class="card-desc">DemoFoundry uses coding agents to program robot tasks in simulation and a renderer trained on paired real and simulated videos to produce photorealistic demonstrations with aligned action labels.</p>
  </div>
</article>

<article class="research-row publication-row pub-card" data-year="2026">
  <div class="card-image">
    <img src="images/research/rico.png" alt="RiCo framework for local contact reasoning and rigid-body motion prediction" loading="lazy" decoding="async">
  </div>
  <div class="card-content">
    <h3 class="card-title"><a href="https://arxiv.org/abs/2610.12333" class="papertitle">RiCo: Neural Simulation of Rigid-Body Interactions via Local Contact Reasoning</a></h3>
    <div class="card-authors">
      Ruixiang Ouyang,
      <a href="https://qiaoguanren.github.io/">Guanren Qiao</a>,
      Fansen Meng,
      <a href="https://yuecideng.github.io"><strong>Yueci Deng</strong></a>,
      Ruixing Jin,
      <a href="http://kuijia.site/">Kui Jia</a>,
      <a href="http://guiliang.me/">Guiliang Liu</a><sup>†</sup>
    </div>
    <div class="card-venue venue-pill">International Conference on Learning Representations (ICLR), 2026</div>
    <div class="action-links publication-links">
      <a href="https://arxiv.org/abs/2610.12333" class="action-link"><i class="ai ai-arxiv" aria-hidden="true"></i> arXiv</a>
      <a href="https://arxiv.org/pdf/2610.12333" class="action-link"><i class="fas fa-file-pdf" aria-hidden="true"></i> PDF</a>
    </div>
    <p class="card-desc">RiCo learns rigid-body dynamics through sparse local contact neighborhoods and intra-object reasoning, improving motion prediction and contact fidelity while generalizing zero-shot to scenes with 270 objects and showing preliminary sim-to-real transfer in multi-ball collisions.</p>
  </div>
</article>

<article class="research-row publication-row pub-card" data-year="2026">
  <div class="card-image">
    <img src="https://robosyn-bench.net/static/assets/robosynchallenge-pipeline.png" alt="RoboSynChallenge">
  </div>
  <div class="card-content">
    <h3 class="card-title"><a href="https://robosyn-bench.net/#/home" class="papertitle">RoboSynChallenge: Mastering Real-World Dexterity via Generalizing Synthesized Manipulation Skills</a></h3>
    <div class="card-authors">RoboSynChallenge Organizing Team</div>
    <div class="card-venue venue-pill">NeurIPS 2026 Competition</div>
    <div class="action-links publication-links">
      <a href="https://robosyn-bench.net/#/home" class="action-link"><i class="fas fa-globe" aria-hidden="true"></i> Website</a>
      <a href="https://robosyn-bench.net/material/RoboSynChallenge-report.pdf" class="action-link"><i class="fas fa-file-alt" aria-hidden="true"></i> Report</a>
      <a href="https://edem-ai.github.io/RoboSynChallenge/html/" class="action-link"><i class="fas fa-book" aria-hidden="true"></i> Document</a>
      <a href="https://github.com/EDEM-AI/RoboSynChallenge" class="action-link"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
    </div>
    <p class="card-desc">A public benchmark for training robot manipulation policies with scalable synthetic data and limited real demonstrations, qualifying them in simulation, and evaluating their generalization on a standardized real-world dual-arm platform.</p>
  </div>
</article>

<article class="research-row publication-row pub-card" data-year="2026">
  <div class="card-image">
    <img src="images/research/pact.jpeg" alt="PAct">
  </div>
  <div class="card-content">
    <h3 class="card-title"><a href="https://pact-project.github.io/" class="papertitle">PAct: Part-Decomposed Single-View Articulated Object Generation</a></h3>
    <div class="card-authors">
      <a href="https://github.com/MobiusLqm">Qingming Liu</a>,
      <a href="https://scholar.google.com/citations?user=ZOf_esUAAAAJ">Xinyue Yao</a>,
      <a href="https://sanbingyouyong.github.io/">Shuyuan Zhang</a>,
      <a href="https://yuecideng.github.io"><strong>Yueci Deng</strong></a>,
      <a href="http://guiliang.me/">Guiliang Liu</a>,
      <a href="https://itszhen.com/">Zhen Liu</a><sup>†</sup>,
      <a href="http://kuijia.site/">Kui Jia</a>
    </div>
    <div class="card-venue venue-pill">ACM SIGGRAPH Asia 2026</div>
    <div class="action-links publication-links">
      <a href="https://arxiv.org/abs/2602.14965" class="action-link"><i class="ai ai-arxiv" aria-hidden="true"></i> arXiv</a>
      <a href="https://pact-project.github.io/" class="action-link"><i class="fas fa-globe" aria-hidden="true"></i> Project</a>
      <a href="https://github.com/Mobiuslqm/PAct" class="action-link"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
    </div>
    <p class="card-desc">PAct generates complete, part-decomposed articulated 3D objects from a single-view image, synthesizing high-fidelity geometry and appearance while estimating kinematic structures for direct use in physics-based simulation.</p>
  </div>
</article>

<article class="research-row publication-row pub-card" data-year="2026">
  <div class="card-image">
    <img src="images/research/apg_vs_ppo.png" alt="APG vs PPO">
  </div>
  <div class="card-content">
    <h3 class="card-title"><span class="papertitle">Backpropagating Through Simulation: Analytic Policy Gradients for Sample and Learning Efficient Differentiable Continuous Control</span></h3>
    <div class="card-authors">
      <a href="https://yuecideng.github.io"><strong>Yueci Deng</strong></a><sup>†</sup>,
    </div>
    <div class="action-links publication-links">
      <a href="https://arxiv.org/pdf/2606.21525" class="action-link"><i class="fas fa-file-alt" aria-hidden="true"></i> Paper</a>
      <a href="https://github.com/yuecideng/analytic_policy_gradients" class="action-link"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
    </div>
    <p class="card-desc">A differentiable-control benchmark and training framework that compares Analytic Policy Gradients with PPO across continuous control tasks, using backpropagation through simulation to study sample-efficient policy optimization.</p>
  </div>
</article>

<article class="research-row publication-row pub-card" data-year="2026">
  <div class="card-image">
    <img src="images/research/ftc.png" alt="FTC">
  </div>
  <div class="card-content">
    <h3 class="card-title"><span class="papertitle">Focus-Then-Contact: Speeding Up Robotic Contact-Rich Task Learning with Affordance-Guided Real-World Residual Reinforcement Learning</span></h3>
    <div class="card-authors">
      <a href="https://qiaoguanren.github.io/">Guanren Qiao</a>,
      Ruixiang Ouyang,
      <a href="https://shengxu.net/">Sheng Xu</a>,
      Ruixing Jin,
      <a href="https://yuecideng.github.io"><strong>Yueci Deng</strong></a>,
      Yunxin Tai,
      <a href="http://kuijia.site/">Kui Jia</a>,
      <a href="http://guiliang.me/">Guiliang Liu</a><sup>†</sup>
    </div>
    <div class="card-venue venue-pill">International Conference on Machine Learning (ICML), 2026</div>
    <div class="action-links publication-links">
      <span class="action-status">Paper / Project / Code (Coming Soon)</span>
    </div>
    <p class="card-desc">A lightweight real-world RL method that uses residual RL and affordance-guided rewards to speed up contact-rich robot manipulation learning with minimal human-in-the-loop effort.</p>
  </div>
</article>

<article class="research-row publication-row pub-card" data-year="2026">
  <div class="card-image">
    <img src="images/research/agent-chord.jpeg" alt="AgentChord">
  </div>
  <div class="card-content">
    <h3 class="card-title"><span class="papertitle">From Reaction to Anticipation: Proactive Failure Recovery through Agentic Task Graph for Robotic Manipulation</span></h3>
    <div class="card-authors">
      <a href="https://shengxu.net/">Sheng Xu</a>,
      Ruixing Jin,
      <a href="https://hnuzhy.github.io/">Huayi Zhou</a>,
      Bo Yue,
      <a href="https://qiaoguanren.github.io/">Guanren Qiao</a>,
      Yunxin Tai,
      <a href="https://yuecideng.github.io"><strong>Yueci Deng</strong></a>,
      <a href="http://kuijia.site/">Kui Jia</a>,
      <a href="http://guiliang.me/">Guiliang Liu</a><sup>†</sup>,
    </div>
    <div class="card-venue venue-pill">Robotics: Science and Systems (RSS), 2026</div>
    <div class="action-links publication-links">
      <a href="https://arxiv.org/abs/2605.11951" class="action-link"><i class="fas fa-file-alt" aria-hidden="true"></i> Paper</a>
      <a href="https://shengxu.net/AgentChord/" class="action-link"><i class="fas fa-globe" aria-hidden="true"></i> Project</a>
      <a href="https://github.com/EDEM-AI/AgentChord" class="action-link"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
    </div>
    <p class="card-desc">A recovery-aware task-graph system that helps real robots anticipate disturbances, switch to prepared recovery branches, and keep long-horizon manipulation moving.</p>
  </div>
</article>

<article class="research-row publication-row pub-card" data-year="2026">
  <div class="card-image">
    <img src="images/research/yoto++.png" alt="YOTO++">
  </div>
  <div class="card-content">
    <h3 class="card-title"><span class="papertitle">YOTO++: Learning Long-Horizon Closed-Loop Bimanual Manipulation from One-Shot Human Video Demonstrations</span></h3>
    <div class="card-authors">
      <a href="https://hnuzhy.github.io/">Huayi Zhou</a>,
      <a href="https://robbinw.github.io/">Ruixiang Wang</a>,
      Yunxin Tai,
      <a href="https://yuecideng.github.io"><strong>Yueci Deng</strong></a>,
      <a href="http://guiliang.me/">Guiliang Liu</a>,
      <a href="http://kuijia.site/">Kui Jia</a><sup>†</sup>
    </div>
    <div class="card-venue venue-pill">Transactions on Pattern Analysis and Machine Intelligence (TPAMI), 2026</div>
    <div class="action-links publication-links">
      <a href="https://ieeexplore.ieee.org/document/11495283/" class="action-link"><i class="fas fa-file-alt" aria-hidden="true"></i> Paper</a>
      <a href="https://hnuzhy.github.io/projects/YOTOPlus/" class="action-link"><i class="fas fa-globe" aria-hidden="true"></i> Project</a>
      <a href="https://hnuzhy.github.io/projects/YOTOPlus/final_YOTO++.pdf" class="action-link"><i class="fas fa-file-pdf" aria-hidden="true"></i> PDF</a>
      <a href="https://github.com/hnuzhy/YOTO" class="action-link"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
    </div>
    <p class="card-desc">YOTO++ (extended from the conference version You Only Teach Once) enables cross-embodiment deployment (from the contralateral to humanoid dual-arm setups), and facilitates diverse bimanual tasks including asynchronous, synchronous and tool-using scenarios, with closed-loop control under dynamic disturbances during pre-grasping.</p>
  </div>
</article>

<article class="research-row publication-row pub-card" data-year="2026">
  <div class="card-image">
    <img src="images/research/ewa.png" alt="EWA">
  </div>
  <div class="card-content">
    <h3 class="card-title"><span class="papertitle">EWA: Aligning Video World Models with Executable Robot Actions via Inverse Dynamics Rewards</span></h3>
    <div class="card-authors">
      <a href="https://robbinw.github.io/">Ruixiang Wang</a>,
      <a href="https://github.com/MobiusLqm">Qingming Liu</a>,
      <a href="https://yuecideng.github.io"><strong>Yueci Deng</strong></a>,
      <a href="http://guiliang.me/">Guiliang Liu</a>,
      <a href="https://itszhen.com/">Zhen Liu</a><sup>†</sup>,
      <a href="http://kuijia.site/">Kui Jia</a>
    </div>
    <div class="action-links publication-links">
      <a href="https://arxiv.org/pdf/2603.17808" class="action-link"><i class="fas fa-file-alt" aria-hidden="true"></i> Paper</a>
      <a href="https://eva-project-page.github.io/" class="action-link"><i class="fas fa-globe" aria-hidden="true"></i> Project</a>
      <a href="https://github.com/RobbinW/EVA" class="action-link"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
    </div>
    <p class="card-desc">A reward-aligned post-training framework that bridges visually plausible video rollouts and executable robot actions via inverse dynamics rewards.</p>
  </div>
</article>

<article class="research-row publication-row pub-card" data-year="2026">
  <div class="card-image">
    <img src="images/sim2real-vla.png" alt="Sim2Real-VLA">
  </div>
  <div class="card-content">
    <h3 class="card-title"><a href="https://openreview.net/pdf?id=H4SyKHjd4c" class="papertitle">Sim2Real VLA: Zero-Shot Generalization of Synthesized Skills to Realistic Manipulation</a></h3>
    <div class="card-authors">
      <a href="https://github.com/ZhaoRunyi">Runyi Zhao</a>,
      <a href="https://shengxu.net/">Sheng Xu</a>,
      Ruixing Jin,
      <a href="https://yuecideng.github.io"><strong>Yueci Deng</strong></a>,
      Yunxin Tai,
      <a href="http://kuijia.site/">Kui Jia</a>,
      <a href="http://guiliang.me/">Guiliang Liu</a><sup>†</sup>
    </div>
    <div class="card-venue venue-pill">International Conference on Learning Representations (ICLR), 2026 Poster</div>
    <div class="action-links publication-links">
      <a href="https://openreview.net/pdf?id=AVVXX0erKT" class="action-link"><i class="fas fa-file-alt" aria-hidden="true"></i> Paper</a>
      <a href="https://github.com/DexForce/EmbodiChain" class="action-link"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
    </div>
    <p class="card-desc">This paper introduces Sim2Real-VLA, a generalist robotic control model that enables zero-shot transfer from synthetic simulation to real-world manipulation tasks.</p>
  </div>
</article>

<article class="research-row publication-row pub-card" data-year="2025" data-category="position">
  <div class="card-image">
    <img src="images/gs-world.png" alt="GS-World">
  </div>
  <div class="card-content">
    <h3 class="card-title"><span class="papertitle">GS-World: An Engine-driven Learning Paradigm for Pursuing Embodied Intelligence using World Models of Generative Simulation</span></h3>
    <span class="pub-tag">Position paper</span>
    <div class="card-authors">
      <a href="http://guiliang.me/">Guiliang Liu</a>,
      <a href="https://yuecideng.github.io"><strong>Yueci Deng</strong></a>,
      <a href="https://itszhen.com/">Zhen Liu</a>,
      <a href="http://kuijia.site/">Kui Jia</a><sup>†</sup>
    </div>
    <div class="action-links publication-links">
      <a href="https://www.researchgate.net/profile/Guiliang-Liu-2/publication/396641390_GS-World_An_Efficient_Engine-driven_Learning_Paradigm_for_Pursuing_Embodied_Intelligence_using_World_Models_of_Generative_Simulation/links/68f33c277d9a4d4e870a9a9d/GS-World-An-Efficient-Engine-driven-Learning-Paradigm-for-Pursuing-Embodied-Intelligence-using-World-Models-of-Generative-Simulation.pdf" class="action-link"><i class="fas fa-file-alt" aria-hidden="true"></i> Paper</a>
    </div>
  </div>
</article>

<article class="research-row publication-row pub-card" data-year="2025">
  <div class="card-image">
    <img src="images/research/dexscale.png" alt="DexScale">
  </div>
  <div class="card-content">
    <h3 class="card-title"><a href="https://edem-ai.github.io/dexscale.github.io/" class="papertitle">DexScale: Automating Data Scaling for Sim2Real Generalizable Robot Control</a></h3>
    <div class="card-authors">
      <a href="http://guiliang.me/">Guiliang Liu</a><sup>*</sup>,
      <a href="https://yuecideng.github.io"><strong>Yueci Deng</strong></a><sup>*</sup>,
      <a href="https://github.com/ZhaoRunyi">Runyi Zhao</a>,
      <a href="https://hnuzhy.github.io/">Huayi Zhou</a>,
      Jian Chen,
      Jietao Chen,
      Ruiyan Xu,
      Yunxin Tai,
      <a href="http://kuijia.site/">Kui Jia</a><sup>†</sup>
    </div>
    <div class="card-venue venue-pill">International Conference on Machine Learning (ICML), 2025 Poster</div>
    <div class="action-links publication-links">
      <a href="https://openreview.net/pdf?id=AVVXX0erKT" class="action-link"><i class="fas fa-file-alt" aria-hidden="true"></i> Paper</a>
      <a href="https://github.com/DexForce/EmbodiChain" class="action-link"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
    </div>
    <p class="card-desc">A novel data engine for automating data generation and scaling for sim-to-real transfer of robotic manipulation tasks.</p>
  </div>
</article>

<article class="research-row publication-row pub-card" data-year="2025">
  <div class="card-image">
    <img src="images/yoto.png" alt="YOTO">
  </div>
  <div class="card-content">
    <h3 class="card-title"><a href="https://hnuzhy.github.io/projects/YOTO" class="papertitle">You Only Teach Once: Learn One-Shot Bimanual Robotic Manipulation from Video Demonstrations</a></h3>
    <div class="card-authors">
      <a href="https://hnuzhy.github.io/">Huayi Zhou</a>,
      <a href="https://robbinw.github.io/">Ruixiang Wang</a>,
      Yunxin Tai,
      <a href="https://yuecideng.github.io"><strong>Yueci Deng</strong></a>,
      <a href="http://guiliang.me/">Guiliang Liu</a>,
      <a href="http://kuijia.site/">Kui Jia</a><sup>†</sup>
    </div>
    <div class="card-venue venue-pill">Robotics: Science and Systems (RSS), 2025</div>
    <div class="action-links publication-links">
      <a href="https://arxiv.org/abs/2501.14208" class="action-link"><i class="fas fa-file-alt" aria-hidden="true"></i> Paper</a>
      <a href="https://github.com/hnuzhy/YOTO" class="action-link"><i class="fab fa-github" aria-hidden="true"></i> Code</a>
    </div>
    <p class="card-desc">This work proposes the YOTO (You Only Teach Once), which can extract and then inject patterns of bimanual actions from as few as a single binocular observation of hand movements, and teach dual robot arms various complex tasks.</p>
  </div>
</article>
</div>

</section>

<script src="{{ '/assets/js/pub-filter.js' | relative_url }}" defer></script>
