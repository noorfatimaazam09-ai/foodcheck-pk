export default function About() {
  return (
    <section className="about-section">
      <h2>Why FoodCheck PK exists</h2>
      <p>
        Most packaged food in Pakistan lists ingredients in fine print, using E-numbers and chemical
        names that mean nothing to the average shopper. Reading "Sodium Benzoate (E211)" or "E102"
        tells you almost nothing unless you already know food chemistry. FoodCheck PK closes that
        gap: paste what's on the label, and get a plain-language read on what's actually inside.
      </p>

      <h2>Who it's for</h2>
      <p>
        Parents checking snacks for their kids, people managing allergies or sensitivities (like
        sulphite or dye reactions), and anyone who wants a quick second opinion on a label before it
        goes in the cart — without needing a biotechnology degree to understand it.
      </p>

      <h2>How the AI feature works</h2>
      <p>
        When you submit an ingredient list, it's sent to Google's Gemini model along with a system
        prompt that instructs it to act as a food-safety reviewer: identify additives and E-numbers,
        classify each as generally safe, worth caution, or best avoided, explain why in one plain
        sentence, and give an overall verdict — without giving medical advice or overstating risk.
        The AI's output is combined with a hand-curated local reference dataset of 40+ common
        additives for extra reliability, so results aren't dependent on the AI alone.
      </p>

      <h2>What it isn't</h2>
      <p>
        FoodCheck PK is not affiliated with, endorsed by, or an official channel of the Punjab Food
        Authority. It doesn't verify PFA-approval status of specific products, and it isn't a
        substitute for medical or regulatory advice. It's a study project built to make food labels
        easier to understand.
      </p>
    </section>
  );
}
