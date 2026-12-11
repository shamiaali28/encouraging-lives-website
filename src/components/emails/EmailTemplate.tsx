interface EmailTemplateProps {
  heading: string;
  rows: { label: string; value: string }[];
  footer: string;
}

const cell = {
  padding: '10px 0',
  borderBottom: '1px solid #d9e0e6',
  verticalAlign: 'top' as const,
};

/** A call-back request, laid out as a simple table for the Encouraging Lives inbox. */
export const EmailTemplate = ({
  heading,
  rows,
  footer,
}: EmailTemplateProps) => (
  <div
    style={{ fontFamily: 'Arial, sans-serif', color: '#0e1b2b', maxWidth: 560 }}
  >
    <h1 style={{ fontSize: 20, color: '#00727a', margin: '0 0 16px' }}>
      {heading}
    </h1>
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15 }}>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label}>
            <td
              style={{ ...cell, width: 140, fontWeight: 700, color: '#3d4b5c' }}
            >
              {row.label}
            </td>
            <td style={{ ...cell, whiteSpace: 'pre-wrap' }}>{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p style={{ fontSize: 13, color: '#6a7787', marginTop: 20 }}>{footer}</p>
  </div>
);
