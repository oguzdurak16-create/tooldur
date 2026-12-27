import type { BlogDetail } from '@/data/blogDetails';

interface Props {
  sections: BlogDetail[];
  sectionClass: string;
  headingClass?: string;
  textClass?: string;
}

/** Yazıya özgü çözümlü örnek ve ölçü tablosu bölümleri. */
export default function BlogDetailSections({ sections, sectionClass, headingClass, textClass }: Props) {
  return sections.map((section) => (
    <section key={section.heading} className={sectionClass}>
      <h2 className={headingClass}>{section.heading}</h2>
      {section.body.map((paragraph) => <p key={paragraph} className={textClass}>{paragraph}</p>)}
      {section.table && (
        <div className="td-detail-table" role="region" aria-label={section.heading} tabIndex={0}>
          <table>
            <thead><tr>{section.table.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
            <tbody>
              {section.table.rows.map((row) => (
                <tr key={row[0]}>
                  <th scope="row">{row[0]}</th>
                  {row.slice(1).map((cell, index) => <td key={section.table?.headers[index + 1]}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  ));
}
