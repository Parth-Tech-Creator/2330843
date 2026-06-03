// components/NotificationCard.tsx
import React, { memo } from 'react';
import { Card, CardContent, Box, Typography, Chip } from '@mui/material';
import { useRouter } from 'next/router';
import { Notification } from '@/types';
import { NotificationTypeChip } from './NotificationTypeChip';
import { PriorityBadge } from './PriorityBadge';
import { Log } from '@/middleware/logger';

interface Props {
  notification: Notification;
  isViewed: boolean;
  showPriority?: boolean;
  onView?: (id: string) => void;
}

function formatTimestamp(ts: string): string {
  try {
    return new Date(ts).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return ts;
  }
}

export const NotificationCard = memo(function NotificationCard({
  notification,
  isViewed,
  showPriority = false,
  onView,
}: Props) {
  const router = useRouter();

  const handleClick = async () => {
    await Log('frontend', 'info', 'component', `Notification card clicked: ${notification.ID}`);
    if (onView) onView(notification.ID);
    router.push(`/notifications/${notification.ID}`);
  };

  return (
    <Card
      onClick={handleClick}
      elevation={0}
      role="button"
      aria-label={`Notification: ${notification.Message}`}
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      sx={{
        border: '1px solid',
        borderColor: isViewed ? 'divider' : 'primary.light',
        borderLeft: isViewed ? undefined : '4px solid',
        borderLeftColor: isViewed ? undefined : 'primary.main',
        borderRadius: 2.5,
        cursor: 'pointer',
        transition: 'all 0.2s',
        backgroundColor: isViewed ? 'background.paper' : 'primary.50',
        '&:hover': {
          boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
          transform: 'translateY(-1px)',
        },
        '&:focus-visible': {
          outline: '2px solid',
          outlineColor: 'primary.main',
          outlineOffset: 2,
        },
      }}
    >
      <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1 }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mb: 1 }}>
              <NotificationTypeChip type={notification.Type} />
              {showPriority && <PriorityBadge type={notification.Type} />}
            </Box>
            <Typography
              variant="body1"
              fontWeight={isViewed ? 400 : 600}
              sx={{
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                color: 'text.primary',
                mb: 0.5,
              }}
            >
              {notification.Message}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {formatTimestamp(notification.Timestamp)}
            </Typography>
          </Box>
          <Box sx={{ flexShrink: 0, mt: 0.5 }}>
            {isViewed ? (
              <Chip
                label="VIEWED"
                size="small"
                sx={{
                  backgroundColor: 'grey.100',
                  color: 'text.secondary',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  height: 20,
                }}
              />
            ) : (
              <Chip
                label="NEW"
                size="small"
                sx={{
                  backgroundColor: '#dcfce7',
                  color: '#15803d',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  height: 20,
                }}
              />
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
});
