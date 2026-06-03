// components/PriorityBadge.tsx
import React, { memo } from 'react';
import { Box, Tooltip } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import { NotificationType } from '@/types';
import { NOTIFICATION_TYPE_WEIGHTS } from '@/constants';

interface Props {
  type: NotificationType;
}

export const PriorityBadge = memo(function PriorityBadge({ type }: Props) {
  const weight = NOTIFICATION_TYPE_WEIGHTS[type];
  const stars = Array.from({ length: weight });

  return (
    <Tooltip title={`Priority weight: ${weight}`} arrow>
      <Box sx={{ display: 'flex', gap: 0.2 }}>
        {stars.map((_, i) => (
          <StarIcon
            key={i}
            sx={{ fontSize: 14, color: '#f59e0b' }}
          />
        ))}
      </Box>
    </Tooltip>
  );
});
