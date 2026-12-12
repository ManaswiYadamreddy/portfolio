export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  title: string;
  context: string;
  date: string;
  /* One-line summary of what the project is. */
  overview: string;
  /* 2-4 highlights: what it does and key results. */
  description: string[];
  links: ProjectLink[];
  tech: string[];
}

/*
 * Sources: the current resume plus each project's README
 * (WorkflowRL, FaceAnchor, CRAFT, Faithfulness-Probes-for-Summarization).
 */
const PROJECTS_DATA: Project[] = [
  {
    title:
      'WorkflowRL: Training a 4B LLM Agent for Multi-Step Workflows over MCP',
    context: 'Independent Project',
    date: 'Dec 2026',
    overview:
      'Trains Qwen3-4B-Instruct to complete multi-step business tasks (support tickets, email, calendar) in a mock SQLite company workspace exposed only through 11 MCP tools, graded by deterministic SQL checks with no LLM judge.',
    description: [
      'Task generator composes filters, actions and constraints so whole combinations can be held out; tiers test a new database, unseen combinations and 30 hand-written tasks.',
      'LoRA SFT raised task success on unseen combinations 3%→53% (Claude Sonnet 5.5: 86%) and on a new database 6%→41%; rejection-sampling SFT reached 56%.',
      'Diagnosed reward hacking in multi-turn GRPO via trajectory audits (stall rate 0.3%→32%), cut it to 13–23% with a stall penalty and step cap, and shipped SFT after a 3-seed comparison (53% vs. 47%).',
      'vLLM serving on one H200 with base model + LoRA handles 44 episodes/min at concurrency 32 (about $1.77 per 1,000 solved tasks).',
    ],
    links: [
      {
        label: 'Project page',
        url: 'https://manaswiyadamreddy.github.io/WorkflowRL/',
      },
      {
        label: 'Replay viewer',
        url: 'https://manaswiyadamreddy.github.io/WorkflowRL/replay.html',
      },
      {
        label: 'Video',
        url:
          'https://github.com/ManaswiYadamreddy/WorkflowRL/blob/main/media/workflowrl_demo.mp4',
      },
      {
        label: 'Reward-hacking case study',
        url:
          'https://github.com/ManaswiYadamreddy/WorkflowRL/blob/main/docs/reward_hacking_case_study.md',
      },
      {
        label: 'GitHub',
        url: 'https://github.com/ManaswiYadamreddy/WorkflowRL',
      },
    ],
    tech: [
      'Qwen3-4B',
      'LoRA / SFT',
      'GRPO',
      'MCP',
      'vLLM',
      'SQLite',
      'Docker',
    ],
  },
  {
    title: 'FaceAnchor: 3D-Guided One-Step Diffusion Face Restoration',
    context: 'CS 585 & CS 599, Boston University · follow-up to CRAFT',
    date: 'Sep 2026 - Dec 2026',
    overview:
      'Studies OSDFace (CVPR 2025), a one-step diffusion model that restores damaged face photos, and makes its outputs closer to the real person; served as a public web demo on a serverless GPU.',
    description: [
      'Showed why the CRAFT hypothesis (better codes in the prompt give better faces) fails: the code tokens are ~39× quieter than CLIP text tokens and add no new information.',
      'A 3D face-shape loss (D3DFR) lowered ArcFace identity error 31.62°→31.40°, about 15× the seed-to-seed noise, vs. a matched LoRA fine-tune of OSDFace.',
      'A training-free per-image timestep rule cut clean-face LPIPS 18% and CelebA FID 18.8→16.3, transferring without refitting.',
      'ONNX→TensorRT FP16 engines behind a 35 dB PSNR quality gate sped inference 2.3× (374→166 ms/face on an L4), deployed with FastAPI/Docker on Modal.',
    ],
    links: [
      {
        label: 'Live demo',
        url: 'https://manaswiyadamreddy--face-restore.us-east.modal.run',
      },
      {
        label: 'Project blog',
        url: 'https://manaswiyadamreddy.github.io/FaceAnchor/',
      },
      {
        label: 'GitHub',
        url: 'https://github.com/ManaswiYadamreddy/FaceAnchor',
      },
    ],
    tech: [
      'PyTorch',
      'Stable Diffusion',
      'LoRA',
      'ONNX',
      'TensorRT',
      'FastAPI',
      'Docker',
      'Modal',
    ],
  },
  {
    title: 'CRAFT: Conditioned Region-Aware Face Restoration',
    context: 'CS 585, Boston University (team of 5)',
    date: 'Jan 2026 - May 2026',
    overview:
      'Trains the VQ stage of an OSDFace-style face-restoration pipeline from scratch on FFHQ, replacing the flat codebook with a hierarchical region-aware quantizer.',
    description: [
      'A BiSeNet face parser splits each face into skin, eyes, hair, lips and background, and each region is quantized against its own three-level residual codebook.',
      'Multi-phase training (HQ self-reconstruction, LQ, then an HQ–LQ association loss), with a reimplementation of OSDFace’s Visual Representation Embedder as a same-codebase baseline.',
      'Rebuilt clean faces from damaged inputs better than the reimplemented OSDFace module: PSNR 21.22 vs. 20.91 dB and L1 0.0623 vs. 0.0654 on 128 evaluation faces.',
    ],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/ManaswiYadamreddy/CRAFT',
      },
      {
        label: 'Follow-up: FaceAnchor',
        url: 'https://manaswiyadamreddy.github.io/FaceAnchor/',
      },
    ],
    tech: ['PyTorch', 'VQ-VAE', 'Residual VQ', 'BiSeNet', 'PatchGAN', 'FFHQ'],
  },
  {
    title: 'Faithfulness Probes for Summarization',
    context: 'CS 505, Boston University (team of 4)',
    date: 'Jan 2026 - May 2026',
    overview:
      'Detects hallucinations in LLM-generated summaries with white-box probes over Llama-2-7B-Chat’s internal states, extending the Lookback Lens detector.',
    description: [
      'Extracts per-token lookback ratios, attention entropies and output-logit statistics in a teacher-forced pass over the AggreFact benchmark.',
      'Compares static logistic-regression probes on aggregated features with 1D-CNN and BiLSTM temporal probes on the raw per-token sequences.',
      'Raised detection AUROC 0.833→0.885 on the AggreFact-FINAL test split (vs. our Lookback Lens replication); gains did not transfer to held-out XSum or NQ-Open.',
    ],
    links: [
      {
        label: 'GitHub',
        url:
          'https://github.com/hannasamuel20/Faithfulness-Probes-for-Summarization',
      },
    ],
    tech: [
      'PyTorch',
      'Llama-2-7B-Chat',
      'Hugging Face',
      'Hallucination Detection',
      '1D-CNN',
      'BiLSTM',
    ],
  },
];

export default PROJECTS_DATA;
