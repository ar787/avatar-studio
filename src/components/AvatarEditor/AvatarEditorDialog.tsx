import { useRef, useEffect } from 'react';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import Tooltip from '@mui/material/Tooltip';

import CreditsBadge from '@/components/CreditsBadge';
import DialogHeader from '@/components/DialogHeader';
import Button from '@ui/components/Button';
import GlassIconButton from '@ui/components/GlassIconButton';
import { Dialog } from '@/ui/components';
import { useSaveEditedAvatar } from '@/hooks/queries/avatars';
import { useAppSelector } from '@/store/hooks';
import { selectUserProfile } from '@/store/user/userSelectors';
import { useAvatarEditor } from './hooks/useAvatarEditor';
import type { AdjustState, PresetType } from '@/types/avatar';
import {
  AvatarEditorCanvas,
  type AvatarEditorCanvasRef,
} from './AvatarEditorCanvas';
import { AvatarEditorControls } from './AvatarEditorControls';
import { AvatarEditorPresets } from './AvatarEditorPresets';

type AvatarEditorDialogProps = {
  open: boolean;
  imageUrl: string;
  name: string;
  avatarId: string;
  albumId?: string;
  initialAdjustments?: AdjustState;
  initialPreset?: PresetType | null;
  onClose: () => void;
};

export function AvatarEditorDialog({
  open,
  imageUrl,
  name,
  avatarId,
  albumId,
  onClose,
}: Readonly<AvatarEditorDialogProps>) {
  const canvasRef = useRef<AvatarEditorCanvasRef>(null);
  const {
    state,
    setBrightness,
    setContrast,
    setSaturation,
    setHueRotation,
    setVibrance,
    setBlur,
    setPreset,
    setTab,
    reset,
  } = useAvatarEditor();
  const { saveEdited, isPending } = useSaveEditedAvatar();
  const credits = useAppSelector(selectUserProfile)?.credits ?? 0;

  useEffect(() => {
    if (!open) return;
    reset('adjust');
  }, [open, reset]);

  const handleTabChange = (
    _: React.SyntheticEvent,
    value: 'adjust' | 'crop' | 'presets',
  ) => setTab(value);

  const handleReset = () => {
    reset(state.activeTab);
    canvasRef.current?.resetCrop();
  };

  const handleOnClose = () => {
    reset('adjust');
    canvasRef.current?.resetCrop();
  };

  const handleSave = async () => {
    const blob = await canvasRef.current?.exportBlob();
    if (!blob) return;
    await saveEdited({
      blob,
      originalName: name,
      albumId: albumId ?? '',
      avatarId,
      adjustments: state.adjustments,
      preset: state.preset,
    });
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      keepMounted
      fullWidth
      onTransitionExited={() => {
        handleOnClose();
      }}
    >
      <DialogHeader
        title="Edit avatar"
        actions={
          <Tooltip title="Reset all changes">
            <GlassIconButton
              size="small"
              aria-label="Reset all changes"
              onClick={handleReset}
            >
              <RestartAltIcon fontSize="small" />
            </GlassIconButton>
          </Tooltip>
        }
        onClose={onClose}
      />

      <DialogContent>
        <Tabs
          value={state.activeTab}
          onChange={handleTabChange}
          variant="fullWidth"
          sx={{ mb: 2.5 }}
        >
          <Tab value="adjust" label="Adjust" />
          <Tab value="presets" label="Presets" />
          <Tab value="crop" label="Crop" />
        </Tabs>
        <Box
          sx={{
            display: 'flex',
            flexDirection: {
              xs: 'column',
              md: state.activeTab === 'adjust' ? 'row' : 'column',
            },
            gap: 2,
          }}
        >
          <AvatarEditorCanvas
            ref={canvasRef}
            imageUrl={imageUrl}
            adjustments={state.adjustments}
            preset={state.preset}
            cropMode={state.activeTab === 'crop'}
          />

          <Box sx={{ flexGrow: 1 }}>
            <Box>
              {state.activeTab === 'adjust' && (
                <AvatarEditorControls
                  adjustments={state.adjustments}
                  onBrightness={setBrightness}
                  onContrast={setContrast}
                  onSaturation={setSaturation}
                  onHueRotation={setHueRotation}
                  onVibrance={setVibrance}
                  onBlur={setBlur}
                />
              )}
              {state.activeTab === 'presets' && (
                <AvatarEditorPresets
                  active={state.preset}
                  onSelect={setPreset}
                />
              )}
              {state.activeTab === 'crop' && (
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ textAlign: 'center' }}
                >
                  Drag and resize the selection to crop the avatar.
                </Typography>
              )}
            </Box>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions>
        <Box sx={{ mr: 'auto' }}>
          <CreditsBadge credits={credits} />
        </Box>
        <Button variant="text" onClick={onClose} disabled={isPending}>
          Cancel
        </Button>
        <Button onClick={handleSave} loading={isPending}>
          Save · 1 credit
        </Button>
      </DialogActions>
    </Dialog>
  );
}
