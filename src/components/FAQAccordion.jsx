import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

function FAQAccordion({ groups }) {
  const [openId, setOpenId] = useState(groups[0]?.items[0]?.question ?? '')

  return (
    <div className="faq-groups">
      {groups.map((group) => (
        <section key={group.category} className="faq-group">
          <h3>{group.category}</h3>
          <div className="faq-list">
            {group.items.map((item) => {
              const isOpen = item.question === openId

              return (
                <article key={item.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => setOpenId(isOpen ? '' : item.question)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <ChevronDown size={18} />
                  </button>
                  <div className="faq-panel">
                    <p>{item.answer}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}

export default FAQAccordion

