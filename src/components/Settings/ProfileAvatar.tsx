import React from 'react';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';

type ProfileAvatarProps = {
  src: string;
  onUpload: (file: File, imageUrl: string) => void;
};

export default function ProfileAvatar({
  src,
  onUpload,
}: Readonly<ProfileAvatarProps>) {
  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        onUpload(file, reader.result as string);
      };

      reader.readAsDataURL(file);
    }
  };
  return (
    <ButtonBase
      component="label"
      role={undefined}
      tabIndex={-1}
      sx={{
        alignSelf: 'center',
        flexDirection: 'column',
        gap: 1,
        borderRadius: '16px',
        color: 'primary.light',
        '&:has(:focus-visible)': {
          outline: '2px solid',
          outlineOffset: '6px',
        },
      }}
    >
      <Avatar src={src} alt="" sx={{ width: 104, height: 104 }} />
      <Typography variant="subtitle2" component="span">
        Change picture
      </Typography>
      <input
        type="file"
        accept="image/*"
        style={{
          border: 0,
          clip: 'rect(0 0 0 0)',
          height: '1px',
          margin: '-1px',
          overflow: 'hidden',
          padding: 0,
          position: 'absolute',
          whiteSpace: 'nowrap',
          width: '1px',
        }}
        onChange={handleAvatarChange}
      />
    </ButtonBase>
  );
}
