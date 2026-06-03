// pages/notifications/[id].tsx
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import {
  Box,
  Typography,
  Chip,
  Divider,
  Button,
  Card,
  CardContent,
  Skeleton,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import FingerprintIcon from '@mui/icons-material/Fingerprint';
import { Layout } from '@/components/Layout';
import { NotificationTypeChip } from '@/components/NotificationTypeChip';
import { PriorityBadge } from '@/components/PriorityBadge';
import { ErrorState } from '@/components/ErrorState';
import { notificationService } from '@/services/notificationService';
import { viewedStorage } from '@/utils/viewedStorage';
import { useNotificationStore } from '@/state/notificationStore';
import { useAuth } from '@/state/authContext';
import { Notification } from '@/types';
import { Log } from '@/middleware/logger';

function formatFull(ts: string): string {
  try {
    return new Date(ts).toLocaleString('en-IN', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  } catch {
    return ts;
  }
}

export default function NotificationDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const { isAuthenticated, isAuthLoading } = useAuth();
  const markViewed = useNotificationStore((s) => s.markViewed);
  const viewedIds = useNotificationStore((s) => s.viewedIds);

  const [notification, setNotification] = useState<Notification | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) router.replace('/login');
  }, [isAuthenticated, isAuthLoading]);

  useEffect(() => {
    if (!id || typeof id !== 'string') return;
    setLoading(true);
    setError(null);

    notificationService
      .getNotificationById(id)
      .then((n) => {
        if (!n) {
          setError('Notification not found.');
          return;
        }
        setNotification(n);
        markViewed(id);
        Log('frontend', 'info', 'page', `Notification viewed: ${id}`);
      })
      .catch((err) => {
        const msg = err instanceof Error ? err.message : 'Failed to load';
        setError(msg);
        Log('frontend', 'error', 'page', `Failed to load notification ${id}: ${msg}`);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (isAuthLoading || (!isAuthenticated && !isAuthLoading)) return null;

  return (
    <Layout title="Notification Details">
      <Box sx={{ maxWidth: 700, mx: 'auto' }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => router.back()}
          sx={{ mb: 3 }}
          aria-label="Go back"
        >
          Back
        </Button>

        {error ? (
          <ErrorState message={error} onRetry={() => router.back()} />
        ) : loading ? (
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
            <CardContent sx={{ p: 4 }}>
              <Skeleton variant="text" width={200} height={32} sx={{ mb: 2 }} />
              <Skeleton variant="rounded" width={120} height={32} sx={{ mb: 3 }} />
              <Skeleton variant="text" width="85%" />
              <Skeleton variant="text" width="65%" sx={{ mb: 3 }} />
              <Skeleton variant="rounded" height={56} />
            </CardContent>
          </Card>
        ) : notification ? (
          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'primary.light', borderRadius: 3 }}>
            <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
              {/* Header Row */}
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <NotificationTypeChip type={notification.Type} size="medium" />
                  <PriorityBadge type={notification.Type} />
                </Box>
                <Chip
                  label={viewedIds.has(notification.ID) ? 'VIEWED' : 'NEW'}
                  size="small"
                  sx={{
                    backgroundColor: viewedIds.has(notification.ID) ? 'grey.100' : '#dcfce7',
                    color: viewedIds.has(notification.ID) ? 'text.secondary' : '#15803d',
                    fontWeight: 700,
                    fontSize: '0.7rem',
                  }}
                />
              </Box>

              {/* Message */}
              <Typography variant="h5" fontWeight={700} sx={{ mb: 3, fontFamily: '"Syne", sans-serif' }}>
                {notification.Message}
              </Typography>

              <Divider sx={{ mb: 3 }} />

              {/* Meta Info */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                  <FingerprintIcon sx={{ color: 'text.disabled', mt: 0.3, fontSize: 18 }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight={600}>
                      NOTIFICATION ID
                    </Typography>
                    <Typography variant="body2" sx={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>
                      {notification.ID}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                  <AccessTimeIcon sx={{ color: 'text.disabled', mt: 0.3, fontSize: 18 }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary" fontWeight={600}>
                      TIMESTAMP
                    </Typography>
                    <Typography variant="body2">{formatFull(notification.Timestamp)}</Typography>
                  </Box>
                </Box>
              </Box>
            </CardContent>
          </Card>
        ) : null}
      </Box>
    </Layout>
  );
}
