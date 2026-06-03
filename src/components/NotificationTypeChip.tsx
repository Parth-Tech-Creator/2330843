// components/NotificationTypeChip.tsx
import React, { memo } from 'react';
import { Chip } from '@mui/material';
import WorkIcon from '@mui/icons-material/Work';
import SchoolIcon from '@mui/icons-material/School';
import EventIcon from '@mui/icons-material/Event';
import { NotificationType } from '@/types';
import { NOTIFICATION_TYPE_COLORS } from '@/constants';

interface Props {
  type: NotificationType;
  size?: 'small' | 'medium';
}

const icons: Record<NotificationType, React.ReactElement> = {
  Placement: <WorkIcon fontSize="small" />,
  Result: <SchoolIcon fontSize="small" />,
  Event: <EventIcon fontSize="small" />,
};

export const NotificationTypeChip = memo(function NotificationTypeChip({ type, size = 'small' }: Props) {
  return (
    <Chip
      icon={icons[type]}
      label={type}
      size={size}
      sx={{
        backgroundColor: NOTIFICATION_TYPE_COLORS[type],
        color: '#fff',
        fontWeight: 700,
        fontSize: size === 'small' ? '0.7rem' : '0.85rem',
        '& .MuiChip-icon': { color: '#fff' },
      }}
    />
  );
});
