import type { Metadata } from 'next'
import { PortfolioShell } from '../components/PortfolioShell'
import { JsonLd } from '../components/JsonLd'
import { publicProfile } from '../lib/publicProfile'
import s from '../profile.module.css'

const url = 'https://www.anshul.ai/publications'
const title = 'Publications and research'
const description = 'Independent technical reports, software, and research by Anshul Gupta on how to verify claims in AI-assisted business analysis.'
const report = '/research/counting-articles'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title: title + ' | Anshul Gupta', description, url, type: 'website' },
}

const software = [
  {
    name: 'Business Analysis Skills',
    url: 'https://github.com/anshulgupta-ai/business-analysis-skills',
    summary: 'Business Report Checker recalculates claims from source records. Customer Feedback Analyst links reported themes to the comments behind them.',
  },
  {
    name: 'Competitor Change Monitor',
    url: 'https://github.com/anshulgupta-ai/competitor-change-monitor',
    summary: 'Compares dated snapshots of public product and pricing pages so a reviewer can trace a reported change to its source.',
  },
]

export default function Publications() {
  return (
    <PortfolioShell>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title, url, description,
        author: { '@type': 'Person', name: publicProfile.name, sameAs: publicProfile.orcid },
        hasPart: [
          { '@type': 'Report', name: 'Counting Articles Across Content Taxonomy Versions', url: publicProfile.siteUrl + report },
          ...software.map(item => ({ '@type': 'SoftwareSourceCode', name: item.name, codeRepository: item.url })),
        ],
      }} />
      <header className={s.pageHeader}>
        <p className={s.eyebrow}>Anshul Gupta · Independent research</p>
        <h1 className={s.title}>{title}</h1>
        <p className={s.lead}>When does a correct number lead to the wrong business decision? I study how definitions, missing records, and the choice of comparison affect what a manager can conclude from an AI-generated report.</p>
        <div className={s.contactLinks}>
          <a href={publicProfile.orcid} rel="me">ORCID iD 0009-0009-5888-1166</a>
          <a href="https://github.com/anshulgupta-ai">GitHub</a>
        </div>
      </header>
      <section id="reports" className={s.section} aria-labelledby="report-heading">
        <h2 id="report-heading" className={s.sectionHeading}>Technical reports</h2>
        <div className={s.rows}>
          <article className={s.row}>
            <div className={s.rowMeta}>
              <p>AG-2026-01</p>
              <p><time dateTime="2026-12-30">December 30, 2026</time></p>
              <p>Not peer reviewed</p>
            </div>
            <div className={s.rowContent}>
              <h3><a className={s.textLink} href={report}>Counting Articles Across Content Taxonomy Versions</a></h3>
              <p>When a topic gains subcategories, does its coverage change? In a worked example, the same ten stories appear to show a 90% decline or a 20% increase, depending on how the tags are counted.</p>
              <div className={s.contactLinks}>
                <a href={report + '.pdf'}>Read the PDF</a>
                <a href={report + '#methods'}>Methods and AI use</a>
                <a href="/research/article-counts-replication.zip" download>Replication files (ZIP)</a>
                <a href={report + '.bib'} download>Citation (BibTeX)</a>
              </div>
            </div>
          </article>
        </div>
      </section>
      <section id="studies" className={s.section} aria-labelledby="studies-heading">
        <h2 id="studies-heading" className={s.sectionHeading}>Research in progress</h2>
        <div className={s.background}>
          <article>
            <h3>Interpreting electricity forecasts</h3>
            <p>Can a region lead in projected sales growth and still face a forecast cut? This study compares successive U.S. Energy Information Administration outlooks and examines how AI-written briefs describe those changes.</p>
          </article>
          <article>
            <h3>Checking business reports against incomplete records</h3>
            <p>A sales partner can report zero sales or fail to report at all. Both can produce the same total. This study tests when the available records support a company-wide claim or a decision to investigate.</p>
          </article>
        </div>
      </section>
      <section id="presentations" className={s.section} aria-labelledby="presentations-heading">
        <h2 id="presentations-heading" className={s.sectionHeading}>Conference presentations</h2>
        <div className={s.rows}>
          <article className={s.row}>
            <div className={s.rowMeta}><p>April 14–17, 2027</p><p>Athens, Georgia</p></div>
            <div className={s.rowContent}>
              <h3>An Evidence-Based Framework for Reviewing AI-Generated Retail Analysis</h3>
              <p>Extended abstract accepted for presentation at the 2027 ACRA/AMA Triennial Conference, hosted by the University of Georgia.</p>
            </div>
          </article>
        </div>
      </section>
      <section id="software" className={s.section} aria-labelledby="software-heading">
        <h2 id="software-heading" className={s.sectionHeading}>Open-source software</h2>
        <div className={s.background}>
          {software.map(item => (
            <article key={item.url}>
              <h3><a className={s.textLink} href={item.url}>{item.name}</a></h3>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </PortfolioShell>
  )
}
