/** Question-and-answer list; pair it with faqPage() structured data. */
export default function Faq({ faqs, title = "Questions students ask" }: { faqs: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="faq">
      <h2>{title}</h2>
      {faqs.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </section>
  );
}
