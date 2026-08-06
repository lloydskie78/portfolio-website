interface SectionHeadingProps {
  index: string;
  title: string;
  linkHref?: string;
  linkLabel?: string;
}

const SectionHeading = ({ index, title, linkHref, linkLabel }: SectionHeadingProps) => {
  return (
    <div className="mb-8 flex items-center justify-between border-b border-border pb-3">
      <span className="section-num">
        {index} — {title}
      </span>
      {linkHref && linkLabel && (
        <a
          href={linkHref}
          target="_blank"
          rel="noopener noreferrer"
          className="section-num transition-colors hover:text-ink"
        >
          {linkLabel} →
        </a>
      )}
    </div>
  );
};

export default SectionHeading;
