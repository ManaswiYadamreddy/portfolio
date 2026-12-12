/* -------------------------------------------------------------------------- */
/*                            External Dependencies                           */
/* -------------------------------------------------------------------------- */

import React from 'react';
import styled from 'styled-components';
import Link from 'next/link';

/* -------------------------- Internal Dependencies ------------------------- */

import Layout, { PageWrapper } from '../components/Layout';
import FooterLink from '../components/Footer';

/* Resume PDF served from public/. Override with NEXT_PUBLIC_RESUME_LINK. */
const RESUME_URL =
  process.env.NEXT_PUBLIC_RESUME_LINK || '/Manaswi_Yadamreddy.pdf';

const SKILLS = [
  {
    label: 'Languages',
    items: 'Python (Pandas, NumPy), C++, C, SQL, JavaScript, Bash',
  },
  {
    label: 'ML Frameworks',
    items:
      'PyTorch, TensorFlow, Hugging Face (Transformers, PEFT/LoRA), scikit-learn, MONAI, OpenCV, spaCy',
  },
  {
    label: 'LLMs & Serving',
    items:
      'vLLM, TensorRT, ONNX Runtime, GPTQ/AWQ, MCP, RAG, FastAPI, Streamlit',
  },
  {
    label: 'Infrastructure',
    items:
      'AWS, Docker, Modal, SLURM/SGE, PostgreSQL/pgvector, Neo4j, SQLite, GitHub Actions CI, pytest, Git',
  },
];

const Resume = () => {
  const previewData = RESUME_URL;

  return (
    <Layout title="Resume">
      <PageWrapper>
        <PageSection>
          <article>
            <h1 className="intro__text">Resumé.</h1>
            <p>
              Reach out to me via my{' '}
              <b>
                <Link href="/contact">contact page</Link>
              </b>{' '}
              .{' '}
              <b>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Go to Resumé Page"
                >
                  view
                </a>
              </b>{' '}
              or{' '}
              <b>
                <a
                  href={RESUME_URL}
                  download="Manaswi_Yadamreddy.pdf"
                  aria-label="Download Resumé PDF"
                >
                  download
                </a>
              </b>{' '}
              the resume{' '}
            </p>
          </article>
          <section aria-label="Technical skills" className="skills">
            <h2>Technical Skills</h2>
            {SKILLS.map((group) => (
              <p key={group.label}>
                <b>{group.label}:</b> {group.items}
              </p>
            ))}
          </section>
          <br />
          <iframe
            src={previewData}
            allowFullScreen
            width="740"
            height="780"
            title="Manaswi Yadamreddy Resumé"
          />
        </PageSection>
        <br />
        <br />
        <FooterLink goto="/contact" className="mt-3 mb-5">
          Are you convinced to contact me now ?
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
  p {
    font-size: calc(var(--font-sm) + 0.9px);
    margin-top: 0.6rem;
    line-height: 2;
    font-weight: 400;
    color: var(--article-color) !important;
  }
  .skills h2 {
    font-size: var(--font-md);
    font-weight: 700;
    margin: 2rem 0 0.5rem;
  }
  .skills p {
    margin: 0.2rem 0;
  }
  iframe {
    width: 100%;
    filter: invert(var(--invert)) grayscale(calc(var(--invert) - 0.15));
    border: none;
    height: 44.5rem;
    @media (min-width: 768px) {
      width: 82.8% !important;
      height: 70.4rem !important;
    }
  }
`;
export default Resume;
