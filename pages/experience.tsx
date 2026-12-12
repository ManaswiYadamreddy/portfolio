/* eslint-disable jsx-a11y/accessible-emoji */

/* -------------------------------------------------------------------------- */
/*                            External Dependencies                           */
/* -------------------------------------------------------------------------- */
import React from 'react';
import styled from 'styled-components';

/* -------------------------- Internal Dependencies ------------------------- */
import Layout, { PageWrapper } from '../components/Layout';
import FooterLink from '../components/Footer';

/* ---------------------------- Image Dependency ---------------------------- */
import { Date } from '../components/Icons';

/*
 * Sources: the current resume, plus lab READMEs / project briefs
 * (BWH FEM pipeline README, BPL Spark! project description,
 * IVC Lab SigLIP 2 scoring README, MedImg manuscript).
 */
const EXPERIENCE: {
  role: string;
  org: string;
  location: string;
  date: string;
  overview: string;
  highlights: string[];
  links: { label: string; url: string }[];
  tech: string[];
}[] = [
  {
    role: 'Graduate Research Assistant (Machine Learning), Nezami Lab',
    org: "Brigham and Women's Hospital, Harvard Medical School",
    location: 'Boston, MA',
    date: 'May 2026 - Present',
    overview:
      'Machine learning for cardiac imaging and patient-specific heart valve simulation.',
    highlights: [
      'Trained a conditional diffusion model on synthetic cluttered/clean image pairs that reduced median echocardiogram clutter 48% vs. raw input (classical filter: 44%), beating the filter on 23/35 frames from 3 unseen patients.',
      'Building an agentic AI system that automates patient-specific aortic valve simulation from segmented CT (meshing, finite-element setup, checks), with an LLM agent that supervises runs and recovers failed solves.',
      'The simulation pipeline models the closed valve in FEBio, with tetrahedral meshes (fTetWild → mmg) that must pass automated verification gates and an anisotropic Lee-Sacks leaflet material fitted to published human biaxial data.',
    ],
    links: [],
    tech: ['Diffusion Models', 'LLM Agents', 'FEBio', 'fTetWild', 'mmg'],
  },
  {
    role: 'Machine Learning Engineer (Practicum)',
    org: 'BU Spark!, Boston University',
    location: 'Boston, MA · Client: Boston Public Library (Digital Commonwealth)',
    date: 'Jan 2026 - May 2026',
    overview:
      'Improved natural-language search for Digital Commonwealth, which gives access to millions of digitized items from over 250 Massachusetts institutions, focusing on search quality, evaluation and usability.',
    highlights: [
      'Added full-text search over 1.6M OCR newspaper chunks (9,897 Boston Traveler records) to the archive’s RAG system, raising Hit@10 0.08→0.39 on 51 gold-standard queries vs. the prior dense-only retriever.',
      'Designed the production hybrid retriever (BGE-M3 dense + keyword + metadata search), raising Hit@50 0.40→0.66 on metadata queries.',
      'Built the user-feedback loop for the team’s GPT-4o + Neo4j GraphRAG Streamlit app.',
    ],
    links: [
      { label: 'Digital Commonwealth', url: 'https://www.digitalcommonwealth.org/' },
    ],
    tech: ['RAG', 'BGE-M3', 'Hybrid Search', 'GPT-4o', 'Neo4j', 'Streamlit'],
  },
  {
    role: 'Graduate Research Assistant',
    org: 'Image and Video Computing Lab, Boston University',
    location: 'Boston, MA',
    date: 'Jan 2026 - May 2026',
    overview:
      'Data curation for a dataset of infant touch seen from the child’s view, used for multimodal contrastive learning.',
    highlights: [
      'Built image-text matching pipelines (BLIP ITM, SigLIP 2) to filter noisy frame-caption pairs from a 264K-clip infant touch dataset.',
      'Scored each image-caption pair with SigLIP 2 sigmoid match scores and checked the scorers against human-labeled samples.',
      'Contributed to the dataset paper “Making Sense of Touch from the Child’s View for Contrastive Learning,” accepted at IEEE ICDL 2026.',
    ],
    links: [{ label: 'Publication', url: '/publications' }],
    tech: ['BLIP ITM', 'SigLIP 2', 'Vision-Language Models', 'Python'],
  },
  {
    role: 'Machine Learning Research Intern',
    org: 'MedImg Lab, IIT Delhi & AIIMS Delhi',
    location: 'New Delhi, India (Remote)',
    date: 'May 2024 - Aug 2025',
    overview:
      'Computer-aided diagnosis of lung metastases in sarcoma patients for a government-funded (ICMR) study.',
    highlights: [
      'Built a model classifying benign vs. metastatic lung nodules, trained on 3D CT scans from 460 patients with patient-wise splits.',
      'Designed an ensemble of multi-scale 3D CNNs with spatial and channel attention reaching 0.85 AUROC (0.86 sensitivity at 0.71 specificity) on 68 held-out patients.',
      'Used Grad-CAM++ heatmaps to explain predictions; written up for the Japanese Journal of Radiology (under review).',
    ],
    links: [{ label: 'Publication', url: '/publications' }],
    tech: ['TensorFlow', 'Python', '3D CNNs', 'Attention', 'Grad-CAM++'],
  },
];

const About = () => {
  return (
    <Layout title="My Experience">
      <PageSection>
        <PageWrapper
          className="mb-5"
          aria-label="You are now in my experience section"
        >
          <h1 className="intro__text">Experience.</h1> <br />
          <article>
            <ul className="timeline">
              {EXPERIENCE.map((job) => (
                <li className="mt-2" key={`${job.role}-${job.org}`}>
                  <a aria-label={`${job.role} at ${job.org}`} tabIndex={-1}>
                    {job.role} · {job.org}
                  </a>
                  <a className="float-right" tabIndex={-1}>
                    <Date /> <b>{job.date}</b>
                  </a>
                  <p className="meta">{job.location}</p>
                  <p>{job.overview}</p>
                  <ul className="highlights">
                    {job.highlights.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  {job.links.length > 0 && (
                    <p className="links">
                      {job.links.map((link) => (
                        <a
                          key={link.url}
                          className="job-link"
                          href={link.url}
                          {...(link.url.startsWith('http')
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                        >
                          {link.label} ↗
                        </a>
                      ))}
                    </p>
                  )}
                  <p className="tech">
                    {job.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          </article>
        </PageWrapper>


      </PageSection>

      <PageWrapper>
        <FooterLink goto="/education" className="mt-3 mb-5">
          View My Education
        </FooterLink>
        <br />
      </PageWrapper>
    </Layout>
  );
};

const PageSection = styled.div`
  .intro__text {
    font-size: var(--font-x-lg);
    font-weight: 900;
    margin: 4rem 0rem 1.5rem;
    position: relative;
  }
  h4 {
    font-size: calc(var(--font-md) + 1.5px);
  }
  p {
    font-size: calc(var(--font-sm) + 0.9px);
    margin-top: 0.6rem;
    line-height: 2;
    font-weight: 400;
    color: var(--article-color) !important;
  }

  p.meta {
    font-size: calc(var(--font-sm) - 0.2px);
    opacity: 0.8;
  }
  ul.timeline ul.highlights {
    list-style-type: disc;
    padding-left: 1.1rem;
    li {
      margin: 0.4rem 0;
      padding-left: 0;
      font-size: calc(var(--font-sm) + 0.9px);
      line-height: 2;
      color: var(--article-color);
      &:before {
        content: none;
      }
    }
  }
  ul.timeline li a.job-link {
    font-size: calc(var(--font-sm) + 0.4px);
    text-decoration: underline;
    margin-right: 1rem;
  }
  p.tech span {
    display: inline-block;
    font-size: calc(var(--font-xs, 11px) + 0.2px);
    padding: 0.2rem 0.6rem;
    margin: 0 0.4rem 0.4rem 0;
    border-radius: 6px;
    background: var(--button-index);
  }
  ul.timeline {
    list-style-type: none;
    position: relative;
    &:before {
      content: ' ';
      background: var(--timeline);
      display: inline-block;
      position: absolute;
      left: 0px;
      width: 1px;
      top: 4px;
      height: 100%;
      z-index: 400;
    }
    li {
      margin: 3rem 0;
      padding-left: 20px;
      &:before {
        content: ' ';
        background: var(--mark);
        display: inline-block;
        position: absolute;
        border-radius: 50%;
        border: 2px solid var(--cw);
        left: -7px;
        width: 15px;
        height: 15px;
        margin-top: 3px;
        z-index: 400;
      }
      a {
        font-size: var(--font-md);
        font-weight: 500;

        color: var(--cw);
        &.float-right {
          text-decoration: underline;
          font-size: calc(var(--font-sm) + 0.9px);
        }
      }
      a svg {
        margin-top: -0.4rem;
        width: 13px;
      }
    }
  }
  @media (max-width: 585px) {
    ul.timeline li a {
      display: block;
      float: none !important;
      margin-top: 5px;
    }
  }
  @media (max-width: 989px) {
    ul.timeline li a {
      display: block;
      float: none !important;
      margin-top: 5px;
    }
  }
  @media (max-width: 220px) {
    ul.timeline li a {
      display: block;
      float: none !important;
      margin-top: 5px;
    }
  }
`;

export default About;
