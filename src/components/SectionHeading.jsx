import Reveal from './Reveal'

function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <Reveal className={`section-heading section-heading--${align}`}>
      {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </Reveal>
  )
}

export default SectionHeading

