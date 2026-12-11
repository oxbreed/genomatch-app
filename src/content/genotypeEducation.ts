/**
 * Source-cited education. Copy stays generic: no pair advice about who to
 * meet, and no treatment instructions. Figures are paraphrased from the
 * WHO page linked on that card.
 */
export type EducationCard = {
  id: string;
  title: string;
  body: string;
  sourceLabel: string;
  sourceUrl: string;
};

export const WHO_FACT_SHEET_URL =
  'https://www.who.int/news-room/fact-sheets/detail/sickle-cell-disease';

export const WHO_AFRICA_URL = 'https://www.afro.who.int/health-topics/sickle-cell-disease';

export const EDUCATION_ATTRIBUTION =
  'Health information summarised from the World Health Organization. GenoMatch is not affiliated with or endorsed by WHO.';

export const GENOTYPE_EDUCATION_CARDS: EducationCard[] = [
  {
    id: 'what',
    title: 'What a genotype is',
    body: 'On GenoMatch, a genotype means the haemoglobin letters a person enters, such as AA or AS. WHO describes sickle-cell disease as an inherited blood condition: a change in the gene that makes haemoglobin can make red blood cells rigid and crescent-shaped. GenoMatch only stores the letters you type.',
    sourceLabel: 'WHO: Sickle-cell disease fact sheet',
    sourceUrl: WHO_FACT_SHEET_URL,
  },
  {
    id: 'africa',
    title: 'How common it is in Africa',
    body: 'WHO’s Regional Office for Africa says about 5% of people worldwide carry a trait gene for a haemoglobin disorder, mainly sickle-cell disease or thalassaemia, and that more than 300,000 babies with a severe form are born each year. In Cameroon, the Republic of the Congo, Gabon, Ghana and Nigeria, it puts prevalence at 20% to 30%. In some parts of Uganda it puts prevalence as high as 45%.',
    sourceLabel: 'WHO Regional Office for Africa: Sickle cell disease',
    sourceUrl: WHO_AFRICA_URL,
  },
  {
    id: 'births',
    title: 'New cases worldwide',
    body: 'WHO’s 2025 fact sheet, using 2021 estimates, says about 7.74 million people were living with sickle-cell disease, with about 515,000 new births that year. It says those births were mainly in sub-Saharan Africa, which accounts for nearly 80% of cases worldwide.',
    sourceLabel: 'WHO: Sickle-cell disease fact sheet',
    sourceUrl: WHO_FACT_SHEET_URL,
  },
  {
    id: 'letters',
    title: 'The five letters members can enter',
    body: 'Members can enter AA, AS, SS, AC, or SC. Those are labels from a result they were given. WHO describes sickle-cell disease as what follows when someone inherits an altered haemoglobin gene from each parent, and sickle-cell trait as inheriting one copy. GenoMatch does not explain what a pair of letters means for anyone’s health.',
    sourceLabel: 'WHO: Sickle-cell disease fact sheet',
    sourceUrl: WHO_FACT_SHEET_URL,
  },
  {
    id: 'testing',
    title: 'How a result is found',
    body: 'WHO says sickle-cell disease is usually found with a blood test, and that finding it early, including through newborn screening where health services offer it, matters for care. GenoMatch does not carry out that test.',
    sourceLabel: 'WHO: Sickle-cell disease fact sheet',
    sourceUrl: WHO_FACT_SHEET_URL,
  },
  {
    id: 'children',
    title: 'Children in the African Region',
    body: 'WHO’s Regional Office for Africa says sickle-cell disease is a major genetic disease in that region. It says most children with the most severe form die before the age of 5, usually from an infection or severe blood loss. Questions about a child belong with a health service, not with this app.',
    sourceLabel: 'WHO Regional Office for Africa: Sickle cell disease',
    sourceUrl: WHO_AFRICA_URL,
  },
  {
    id: 'inheritance',
    title: 'When both parents carry a trait',
    body: 'WHO’s Regional Office for Africa says a child of two carriers has a 25% chance of inheriting the condition and a 50% chance of being a carrier. It also says most carriers live healthy lives. GenoMatch does not use those chances to suggest who you should meet.',
    sourceLabel: 'WHO Regional Office for Africa: Sickle cell disease',
    sourceUrl: WHO_AFRICA_URL,
  },
  {
    id: 'myths',
    title: 'A few things this app will not do',
    body: 'A letter on a profile is not a diagnosis, and it is not advice about who to spend time with. You choose your own preferences. Questions about a blood result belong with a health worker.',
    sourceLabel: 'WHO: Sickle-cell disease fact sheet',
    sourceUrl: WHO_FACT_SHEET_URL,
  },
  {
    id: 'privacy',
    title: 'Privacy',
    body: 'A genotype you enter is sensitive information. It appears on your profile because you chose to share it. It is not put in notification text. GenoMatch’s privacy policy covers what you type here.',
    sourceLabel: 'WHO: Sickle-cell disease fact sheet',
    sourceUrl: WHO_FACT_SHEET_URL,
  },
];

export const EDUCATION_FOOTER = `Educational information, not medical advice. ${EDUCATION_ATTRIBUTION}`;
