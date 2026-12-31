import type { Metadata } from 'next'
import { PortfolioShell } from '../../components/PortfolioShell'
import { JsonLd } from '../../components/JsonLd'
import s from '../../profile.module.css'

const title = 'Counting Articles Across Content Taxonomy Versions'
const url = 'https://www.anshul.ai/research/counting-articles'
const pdf = url + '.pdf'
const archive = 'https://www.anshul.ai/research/article-counts-replication.zip'
const abstract = 'Can a publisher compare article counts across two versions of a content taxonomy? An audit of IAB Tech Lab’s Content Taxonomy 3.1 and the draft of 3.2 identifies five categories that gained their first subcategories. In a test with twelve synthetic articles, the original Green Vehicles tag shows a 90% drop, while summing tag counts suggests a 20% increase. Counting distinct articles shows that the same ten stories remain in scope. If a publisher retains only the tag totals and allows unrestricted overlap, those totals can represent six to twelve articles. Two questions about overlap recover the exact count.'
const description = 'A reproducible test of how new subcategories affect counts of unique articles, using IAB Content Taxonomy 3.1 and draft 3.2.'

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: 'Anshul Gupta' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', title, url, description, publishedTime: '2026-12-30' },
  other: {
    citation_title: title,
    citation_author: 'Gupta, Anshul',
    citation_publication_date: '2026/12/30',
    citation_technical_report_number: 'AG-2026-01',
    citation_pdf_url: pdf,
    citation_language: 'en',
    'DC.publisher': 'Anshul Gupta',
  },
}

export default function CountingArticles() {
  return (
    <PortfolioShell>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Report',
        name: title, headline: title, url, abstract,
        author: { '@type': 'Person', name: 'Anshul Gupta', url: 'https://www.anshul.ai/' },
        datePublished: '2026-12-30',
        reportNumber: 'AG-2026-01',
        isAccessibleForFree: true,
        encoding: { '@type': 'MediaObject', encodingFormat: 'application/pdf', contentUrl: pdf },
      }} />
      <article>
        <header className={s.pageHeader}>
          <p className={s.eyebrow}><a className={s.textLink} href="/publications">Publications and research</a></p>
          <h1 className={s.title}>{title}</h1>
          <p className={s.lead}><span className="citation_author">Anshul Gupta</span> · <time dateTime="2026-12-30">December 30, 2026</time></p>
          <p className={s.muted}>Technical report AG-2026-01 · 4 pages · Not peer reviewed</p>
          <div className={s.actions}>
            <a className={s.button} href={pdf}>Read the report (PDF)</a>
            <a className={s.secondaryButton} href={archive} download>Download replication files (ZIP)</a>
          </div>
        </header>
        <section className={s.section} aria-labelledby="abstract">
          <h2 id="abstract" className={s.sectionHeading}>Abstract</h2>
          <p className={s.bio}>{abstract}</p>
        </section>
        <section className={s.section} aria-labelledby="replication">
          <h2 id="replication" className={s.sectionHeading}>Reproduce the results</h2>
          <div className={s.bio}>
            <p>The archive includes twelve synthetic headlines, their assigned tags, a Python script and the expected results. No publisher records or classifier predictions were used.</p>
            <p>Extract the ZIP and run <code>python3 reproduce.py</code> in the extracted folder with Python 3.10 or later. To also compare the two public IAB Tech Lab tables at the revision used in the report, run <code>python3 reproduce.py --download</code>.</p>
          </div>
        </section>
        <section className={s.section} aria-labelledby="methods">
          <h2 id="methods" className={s.sectionHeading}>Methods note</h2>
          <div className={s.bio}>
            <p>OpenAI ChatGPT generated the illustrative headlines and tag assignments, compared the two public taxonomy tables, wrote and ran the Python analysis, and drafted the report and figure. The example tests counting rules. It measures neither a publisher’s actual coverage nor a classifier’s accuracy.</p>
          </div>
        </section>
        <section className={s.section} aria-labelledby="citation">
          <h2 id="citation" className={s.sectionHeading}>Suggested citation</h2>
          <p><a className={s.textLink} href="/research/counting-articles.bib" download>Download BibTeX citation</a></p>
          <p className={s.bio}>Gupta, A. (2026). <cite>{title}</cite>. Technical report AG-2026-01. <a href={url} className={s.textLink}>{url}</a></p>
        </section>
      </article>
    </PortfolioShell>
  )
}
