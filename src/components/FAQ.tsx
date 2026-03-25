import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'What areas do you serve in Jacksonville?',
    answer: 'We serve all of Jacksonville, FL and surrounding communities including the Beaches, Southside, Mandarin, San Marco, Riverside, Arlington, and the greater Duval County area.',
  },
  {
    question: 'Do I need to provide the materials?',
    answer: 'No, we can source and provide all necessary materials for your project. We work with trusted local suppliers to ensure quality parts and competitive pricing. You can also provide your own materials if you prefer.',
  },
  {
    question: 'How do you handle pricing and estimates?',
    answer: 'We provide free estimates for most projects. Our pricing is transparent and based on the scope of work. We charge by the job, not by the hour, so you know exactly what to expect before we start.',
  },
  {
    question: 'Are your handymen licensed and insured?',
    answer: 'Yes, all our craftsmen are fully licensed, bonded, and insured. We carry comprehensive general liability and workers compensation insurance for your complete protection.',
  },
  {
    question: 'What if I have a long list of repairs?',
    answer: 'That is exactly what we specialize in. Bring us your entire honey-do list and we will tackle it efficiently. Many customers save money by bundling multiple repairs into a single visit.',
  },
  {
    question: 'Do you offer emergency or same-day service?',
    answer: 'We offer same-day service when available and can handle urgent repairs quickly. Call us at (904) 290-5700 and we will do our best to accommodate your schedule.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-20 sm:py-28 bg-navy-900/40">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <span className="text-amber-500 font-semibold text-sm tracking-wider uppercase mb-3 block">
            FAQ
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-warm-50 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-warm-400 text-lg">
            Everything you need to know about working with us.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={index}
                className="bg-navy-800/50 border border-navy-700/40 rounded-xl overflow-hidden hover:border-navy-600/60 transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between text-left px-6 py-5 gap-4"
                >
                  <span className="text-warm-100 font-medium text-[15px]">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-amber-500 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-warm-400 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
