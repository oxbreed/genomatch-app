/**
 * Source-cited education. Copy stays generic: no pair percentages, no
 * safe/unsafe labels, and no advice about who to avoid.
 * URLs were checked on 5 Dec 2026 (HTTP 200).
 */
export type EducationCard = {
  id: string;
  title: string;
  body: string;
  sourceLabel: string;
  sourceUrl: string;
};

export const GENOTYPE_EDUCATION_CARDS: EducationCard[] = [
  {
    id: 'what',
    title: 'What a genotype is',
    body: 'On GenoMatch, a genotype means the haemoglobin letters a person enters, such as AA or AS. Health services use a blood test when they describe haemoglobin types. GenoMatch only stores the letters you type.',
    sourceLabel: 'NHS: Sickle cell disease',
    sourceUrl: 'https://www.nhs.uk/conditions/sickle-cell-disease/',
  },
  {
    id: 'letters',
    title: 'The five letters members can enter',
    body: 'Members can enter AA, AS, SS, AC, or SC. These are the labels people use for a result they were given. GenoMatch does not explain what a pair of letters means for anyone’s health.',
    sourceLabel: 'NHS: Sickle cell disease',
    sourceUrl: 'https://www.nhs.uk/conditions/sickle-cell-disease/',
  },
  {
    id: 'testing',
    title: 'How testing works',
    body: 'A haemoglobin type is usually checked with a blood test arranged by a midwife, GP, or hospital laboratory. The NHS describes antenatal screening as a questionnaire and a blood test. Having the test is your choice.',
    sourceLabel: 'NHS: Screening for sickle cell and thalassaemia',
    sourceUrl: 'https://www.nhs.uk/pregnancy/your-pregnancy-care/screening-for-sickle-cell-and-thalassaemia/',
  },
  {
    id: 'newborn',
    title: 'Newborn screening in England',
    body: 'In England, babies are offered a newborn blood spot test, which includes sickle cell screening. A midwife or other health professional explains that test. GenoMatch does not carry it out.',
    sourceLabel: 'NHS: Newborn blood spot test',
    sourceUrl: 'https://www.nhs.uk/baby/newborn-screening/blood-spot-test/',
  },
  {
    id: 'clinician',
    title: 'Speaking with a clinician',
    body: 'If you are unsure of your genotype, ask a GP, midwife, or hospital haematology service. They can explain a result for you. GenoMatch cannot.',
    sourceLabel: 'NHS England: Sickle cell and thalassaemia screening programme',
    sourceUrl: 'https://www.gov.uk/guidance/sickle-cell-and-thalassaemia-screening-programme-overview',
  },
  {
    id: 'myths',
    title: 'A few things this app will not do',
    body: 'A letter on a profile is not a diagnosis, and it is not advice about who to spend time with. You choose your own preferences. Questions about a blood result belong with a clinician.',
    sourceLabel: 'WHO: Sickle-cell disease fact sheet',
    sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/sickle-cell-disease',
  },
  {
    id: 'privacy',
    title: 'Privacy',
    body: 'A genotype you enter is sensitive information. It appears on your profile because you chose to share it. It is not put in notification text. Screening services publish their own confidentiality information, and GenoMatch’s privacy policy covers what you type here.',
    sourceLabel: 'NHS England: Sickle cell and thalassaemia screening programme',
    sourceUrl: 'https://www.gov.uk/guidance/sickle-cell-and-thalassaemia-screening-programme-overview',
  },
];

export const EDUCATION_FOOTER = 'Educational information, not medical advice.';
