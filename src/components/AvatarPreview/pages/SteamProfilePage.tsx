import Box from '@mui/material/Box';

import { personName, type ExamplePerson } from '../exampleAvatars';
import { steamColors } from './colors';
import { Column, ExampleBar, ExampleCover, Row } from './parts';
import { SteamAvatar } from './SteamPages';
import { SteamBox, SteamProfileLayout } from './SteamProfileLayout';

const games = [
  { hours: 214, progress: 0.7 },
  { hours: 38, progress: 0.35 },
  { hours: 12, progress: 0.5 },
  { hours: 4, progress: 0.2 },
];

const comments: { person: ExamplePerson; text: string }[] = [
  { person: 0, text: '+rep, good teammate' },
  { person: 'own', text: 'thanks, see you tonight' },
  { person: 1, text: 'nice new avatar' },
];

export function SteamProfilePage() {
  return (
    <SteamProfileLayout artworkCount={2}>
      <SteamBox title="Recent Activity">
        <Column sx={{ gap: '10px', p: '10px' }}>
          {games.map(({ hours, progress }, index) => (
            <Column
              key={hours}
              sx={{
                gap: '10px',
                p: '10px',
                backgroundColor: 'rgba(0, 0, 0, 0.25)',
              }}
            >
              <Row sx={{ alignItems: 'flex-start', gap: '14px' }}>
                <ExampleCover index={index} sx={{ width: 184, height: 69 }} />
                <Box
                  sx={{
                    width: 120,
                    height: 12,
                    mt: '6px',
                    borderRadius: 999,
                    backgroundColor: steamColors.placeholder,
                  }}
                />
                <Box sx={{ ml: 'auto', color: steamColors.secondaryText }}>
                  {hours} hrs on record
                </Box>
              </Row>
              <Row sx={{ gap: 1.5 }}>
                Achievement Progress
                <ExampleBar
                  progress={progress}
                  track="rgba(0, 0, 0, 0.4)"
                  fill={steamColors.secondaryText}
                  sx={{ width: 360, height: 10 }}
                />
              </Row>
            </Column>
          ))}
        </Column>
      </SteamBox>
      <SteamBox title="Comments">
        <Column sx={{ gap: 2, p: 2, fontSize: 14 }}>
          {comments.map(({ person, text }) => (
            <Row key={person} sx={{ alignItems: 'flex-start', gap: 1.5 }}>
              <SteamAvatar person={person} side={40} />
              <Column sx={{ gap: 0.5 }}>
                <Box sx={{ color: steamColors.online }}>
                  {personName(person)}
                </Box>
                <Box>{text}</Box>
              </Column>
            </Row>
          ))}
        </Column>
      </SteamBox>
    </SteamProfileLayout>
  );
}
