import Box from '@mui/material/Box';

/** Shows that a picture was made by AI. */
export default function AIBadge() {
  return (
    <Box
      component="span"
      role="img"
      aria-label="AI-generated"
      sx={{
        position: 'absolute',
        top: 8,
        left: 8,
        px: '6px',
        py: '1px',
        borderRadius: '6px',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        color: '#fff',
        fontSize: 11,
        fontWeight: 700,
        lineHeight: 1.4,
        pointerEvents: 'none',
      }}
    >
      AI
    </Box>
  );
}
