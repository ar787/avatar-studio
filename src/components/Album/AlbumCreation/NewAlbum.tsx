import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';

type NewAlbumProps = {
  onClick: () => void;
};

export default function NewAlbum({ onClick }: Readonly<NewAlbumProps>) {
  return (
    <ButtonBase
      onClick={onClick}
      sx={(theme) => ({
        width: '100%',
        minHeight: 160,
        flexDirection: 'column',
        gap: 0.75,
        borderRadius: '20px',
        border: `1.5px dashed ${theme.palette.surface.fillHover}`,
        color: 'primary.light',
        transition: theme.transitions.create('background-color'),
        '&:hover': { backgroundColor: 'surface.background' },
        '&.Mui-focusVisible': { borderColor: 'primary.light' },
      })}
    >
      <AddIcon sx={{ fontSize: 32 }} />
      <Typography variant="subtitle2" component="span">
        New album
      </Typography>
    </ButtonBase>
  );
}
