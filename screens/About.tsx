import { GenoLegalScreen } from '../src/components/shell';
import {
  GENOMATCH_ABOUT_LINE,
  GENOMATCH_OPERATOR_NAME,
  GENOMATCH_PARENT_LINE,
} from '../src/constants/company';

type AboutProps = {
  onBack: () => void;
};

const SECTIONS = [
  {
    title: 'Who we are',
    body: `GenoMatch is operated by ${GENOMATCH_OPERATOR_NAME}. It is a dating app for adults who want to share a genotype they entered themselves.`,
  },
  {
    title: 'Contact',
    body: GENOMATCH_ABOUT_LINE,
  },
  {
    title: 'Legal',
    body:
      'Privacy Policy and Community Guidelines explain how we handle your data and what we expect from every member. You can open them from your Profile screen at any time.',
  },
];

export default function About({ onBack }: AboutProps) {
  return (
    <GenoLegalScreen
      title="About"
      subtitle={`${GENOMATCH_ABOUT_LINE}\n${GENOMATCH_PARENT_LINE}`}
      sections={SECTIONS}
      onBack={onBack}
    />
  );
}
