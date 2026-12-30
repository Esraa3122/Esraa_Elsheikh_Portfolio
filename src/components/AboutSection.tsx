import SkillsSection from './SkillsSection';
export default function AboutSection() {
  return (
    <section className="wrap block-section two" id="about">
      <div>
        <h2>
          About me<span>.</span>
        </h2>
        <p className="bio">
          I’m Esraa, a Flutter developer based in Mansoura, Egypt. I studied statistics and computer
          science at Mansoura University and trained at NTI, ITI and iGenTech.
        </p>
        <p className="bio">
          I like working on the parts of an app you notice every day. A message that arrives instantly. A
          book that opens where you left it. A shopping bag that remembers what you picked.
        </p>
      </div>
      <SkillsSection />
    </section>
  );
}
