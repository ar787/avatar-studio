import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import Section from '@/components/Section';

type QuestionsProps = {
  questions: { question: string; answer: string }[];
};

export default function Questions({ questions }: Readonly<QuestionsProps>) {
  return (
    <Section title="Questions">
      <Stack
        spacing={2.5}
        sx={{
          p: 2.5,
          borderRadius: '20px',
          backgroundColor: 'surface.background',
        }}
      >
        {questions.map(({ question, answer }) => (
          <div key={question}>
            <Typography variant="subtitle1" component="h3">
              {question}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.5, maxWidth: 720 }}
            >
              {answer}
            </Typography>
          </div>
        ))}
      </Stack>
    </Section>
  );
}
