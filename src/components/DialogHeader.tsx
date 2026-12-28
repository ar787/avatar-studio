import type { ReactNode } from 'react';
import DialogTitle from '@mui/material/DialogTitle';
import CloseIcon from '@mui/icons-material/Close';

import GlassIconButton from '@ui/components/GlassIconButton';

type DialogHeaderProps = {
  title: string;
  /** Buttons between the title and the close button. */
  actions?: ReactNode;
  onClose: () => void;
};

export default function DialogHeader({
  title,
  actions,
  onClose,
}: Readonly<DialogHeaderProps>) {
  return (
    <DialogTitle
      component="div"
      sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
    >
      <span style={{ flexGrow: 1 }}>{title}</span>
      {actions}
      <GlassIconButton size="small" aria-label="Close" onClick={onClose}>
        <CloseIcon fontSize="small" />
      </GlassIconButton>
    </DialogTitle>
  );
}
