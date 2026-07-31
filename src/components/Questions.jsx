import FadeIn from "./FadeIn";

const faqItems = [
  {
    question: "What types of properties are available at Binghatti Dusk?",
    answer: "Binghatti Dusk offers a unique collection of property types " +
    "that vary between studios and 1 bedroom apartments with a total of " +
    "105 residential units comprising 52 studios and 53 one-bedroom apartments, " + 
    "in addition to 2 commercial properties on the ground floor."
  },
  {
    question: "How many floors does Binghatti Dusk have?",
    answer: "The building is a 5 storey development with 4 "+
    "residential floors, 2 basement levels for parking, and a roof."
  },
  {
    question: "When is the completion date for Binghatti Dusk?",
    answer: "The project is ready to move."


  },
  {
    question: "What is the payment plan for Binghatti Dusk?",
    answer: "Binghatti Dusk offers a flexible payment plan structure that goes as follows: " +
    "20% down payment upon signing the contract, " +
    "50% during the construction process, " +
    "30% on project completion."
  },
  {
    question: "What makes Binghatti Dusk a good investment?",
    answer: "Binghatti Dusk offers excellent investment potential due to its: " +
    "Unique Design Concept: Inspired by the transitions of daylight, offering distinctive architectural design. " +
    "Intimate Community: Only 105 units in a low rise building, which ensures exclusivity. " +
    "Strategic Location: Located in District 16, JVC, with a family friendly environment."
  },
  {
    question: "Where is Binghatti Dusk exactly located?",
    answer: "Binghatti Dusk is situated in District 16 of Jumeirah Village Circle (JVC), " +
    "Dubai, in a popular residential neighborhood known for its family friendly environment, " +
    "with many attractions nearby such as Dubai Marina, Mall of the Emirates, Al Khail Avenue Mall, and more."
  },
  {
    question: "Does Binghatti Dusk come furnished?",
    answer: "Yes, Binghatti Dusk offers both furnished and unfurnished apartments."
  }
];

export default function Questions() {
  return (
    <section id="questions" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <h2 className="text-center text-4xl md:text-6xl font-extralight uppercase tracking-[0.06em] text-white/90 mb-14">
            Frequently Asked <span className="text-white/60">Questions</span>
          </h2>
        </FadeIn>
        <div className="max-w-6xl mx-auto space-y-4">
          {faqItems.map((item, idx) => (
            <FadeIn key={item.question} delay={idx * 0.06}>
              <details className="group py-2 border-b border-white/10">
                <summary className="list-none cursor-pointer py-4 flex items-center justify-between gap-6">
                  <span className="text-2xl md:text-[2.15rem] font-semibold tracking-[0.02em] text-white/95">
                    {item.question}
                  </span>
                  <span className="text-white/60 text-2xl leading-none transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-4 pr-10 text-base md:text-lg text-white/70 font-light leading-relaxed">
                  {item.answer}
                </p>
              </details>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
