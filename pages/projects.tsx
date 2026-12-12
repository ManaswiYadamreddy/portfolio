/* -------------------------------------------------------------------------- */
/*                            External Dependencies                           */
/* -------------------------------------------------------------------------- */

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

/* -------------------------- Internal Dependencies ------------------------- */

import Layout, { PageWrapper } from '../components/Layout';
import FooterLink from '../components/Footer';
import { getTransitions } from '../components/Utils';
import PROJECTS_DATA from '../components/AppData/projects';

/* ---------------------------- Image Dependency ---------------------------- */
import { Github } from '../components/Icons';

const projects = PROJECTS_DATA;

const Projects = () => {
  return (
    <Layout title="Projects">
      <PageSection>
        <PageWrapper>
          <h1 className="intro__text">Projects.</h1>

          <ProjectList>
            {projects.map((project, index) => (
              <ProjectRow
                key={project.title}
                {...getTransitions(0.1 + index * 0.07)}
              >
                <RowIndex className="p-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </RowIndex>

                <RowMeta>
                  <ProjectTitle className="p-title">
                    {project.title}
                  </ProjectTitle>
                  <ProjectContext>{project.context}</ProjectContext>
                  <ProjectDate>{project.date}</ProjectDate>
                  <LinkList>
                    {project.links.map((link) => (
                      <GithubLink
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title}: ${link.label}`}
                        title={link.label}
                      >
                        {link.label === 'GitHub' && <Github />}
                        <span>{link.label}</span>
                        <Arrow className="arrow" aria-hidden="true">
                          ↗
                        </Arrow>
                      </GithubLink>
                    ))}
                  </LinkList>
                  <TechList className="p-tech">
                    {project.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </TechList>
                </RowMeta>

                <RowBody>
                  <p className="overview">{project.overview}</p>
                  <ul>
                    {project.description.map((line, idx) => (
                      <li key={idx}>{line}</li>
                    ))}
                  </ul>
                </RowBody>
              </ProjectRow>
            ))}
          </ProjectList>
        </PageWrapper>
      </PageSection>

      <PageWrapper>
        <FooterLink goto="/publications" className="mt-3 mb-5">
          View My Publications
        </FooterLink>
        <br />
      </PageWrapper>
    </Layout>
  );
};

export const PageSection = styled.div`
  .intro__text {
    font-size: var(--font-x-lg);
    font-weight: 900;
    margin: 4rem 0rem 1.5rem;
    position: relative;
  }
`;

/* ------------------------------ Project rows ------------------------------ */

const ProjectList = styled.div`
  margin-bottom: 4.5rem;
  border-top: 1px solid var(--timeline);
`;

const ProjectRow = styled(motion.article)`
  position: relative;
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1fr) minmax(0, 1.4fr);
  gap: 0 2.5rem;
  padding: 2.8rem 0 2.8rem 1.2rem;
  border-bottom: 1px solid var(--timeline);
  transition: background 0.3s ease, padding-left 0.3s ease;

  /* neutral rail that grows in on hover */
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 2px;
    border-radius: 999px;
    background: var(--cw);
    transform: scaleY(0);
    transform-origin: top;
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }

  &:hover {
    background: var(--gray-alpha, transparent);
    padding-left: 1.8rem;
  }

  &:hover::before {
    transform: scaleY(1);
  }

  /*
   * Hover styles for children are scoped by class rather than by the
   * styled-components component selector, which would require the
   * babel/SWC plugin that this project does not enable.
   */
  &:hover .p-index {
    color: var(--cw);
    -webkit-text-stroke-color: transparent;
    transform: translateY(-2px);
  }

  &:hover .p-tech span {
    border-color: var(--timeline);
  }

  @media (max-width: 900px) {
    grid-template-columns: 3rem minmax(0, 1fr);
    gap: 0 1.2rem;
    padding: 2.1rem 0 2.1rem 1rem;

    &:hover {
      padding-left: 1.3rem;
    }
  }
`;

const RowIndex = styled.div`
  font-family: var(--font-family-monospace, monospace);
  font-size: 2.4rem;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;

  /* outlined "ghost" numeral that fills in on row hover */
  color: transparent;
  -webkit-text-stroke: 1.2px var(--timeline);
  transition: color 0.35s ease, -webkit-text-stroke-color 0.35s ease,
    transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);

  @media (max-width: 900px) {
    font-size: 1.6rem;
  }
`;

const RowMeta = styled.div`
  min-width: 0;
`;

const LinkList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0 0.5rem;
`;

const RowBody = styled.div`
  min-width: 0;

  ul {
    margin: 0;
    padding-left: 1.1rem;
  }

  li {
    font-size: calc(var(--font-sm) + 0.4px);
    margin: 0 0 0.6rem;
    line-height: 1.9;
    color: var(--article-color) !important;
  }

  p.overview {
    color: var(--cw) !important;
  }

  p {
    font-size: calc(var(--font-sm) + 0.4px);
    margin: 0 0 0.9rem;
    line-height: 1.9;
    color: var(--article-color) !important;

    &:last-child {
      margin-bottom: 0;
    }
  }

  @media (max-width: 900px) {
    grid-column: 2;
    margin-top: 1.1rem;
  }
`;

const ProjectTitle = styled.h2`
  font-size: calc(var(--font-md) + 2px);
  font-weight: 700;
  line-height: 1.4;
  margin: 0 0 0.55rem;
  color: var(--cw);
`;

const ProjectContext = styled.div`
  font-size: calc(var(--font-sm) - 0.4px);
  line-height: 1.6;
  color: var(--article-color);
`;

const ProjectDate = styled.div`
  margin-top: 0.4rem;
  font-family: var(--font-family-monospace, monospace);
  font-size: calc(var(--font-xs, 11px) + 0.2px);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--article-color);
  opacity: 0.8;
`;

const Arrow = styled.span`
  display: inline-block;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
`;

const GithubLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-top: 1rem;
  padding: 0.35rem 0.85rem;
  font-size: calc(var(--font-xs, 11px) + 0.4px);
  font-weight: 500;
  color: var(--cw);
  border: 1px solid var(--timeline);
  border-radius: 999px;
  transition: border-color 0.25s ease, background 0.25s ease,
    transform 0.25s ease;

  svg {
    width: 14px;
    height: 14px;
  }

  &:hover {
    border-color: var(--cw);
    background: var(--button-index);
    transform: translateY(-1px);
  }

  &:hover .arrow {
    transform: translate(2px, -2px);
  }
`;

const TechList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 1.1rem;

  span {
    font-size: calc(var(--font-xs, 11px) + 0.2px);
    padding: 0.25rem 0.65rem;
    border-radius: 6px;
    background: var(--button-index);
    border: 1px solid transparent;
    color: var(--article-color);
    letter-spacing: 0.02em;
    transition: border-color 0.25s ease, color 0.25s ease;
  }
`;

export default Projects;
