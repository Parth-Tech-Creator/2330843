// pages/priority.tsx
import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import {
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
  Divider,
  Alert,
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import { Layout } from '@/components/Layout';
import { NotificationCard } from '@/components/NotificationCard';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { usePriorityNotifications } from '@/hooks/usePriorityNotifications';
import { useAuth } from '@/state/authContext';
import { Log } from '@/middleware/logger';
import { PRIORITY_TOP_N_OPTIONS } from '@/config/api';

export default function PriorityPage() {
  const { isAuthenticated, isAuthLoading } = useAuth();
  const router = useRouter();
  const {
    priorityNotifications,
    topN,
    loading,
    error,
    viewedIds,
    markViewed,
    setTopN,
    refetch,
  } = usePriorityNotifications();

  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) router.replace('/login');
  }, [isAuthenticated, isAuthLoading]);

  useEffect(() => {
    Log('frontend', 'info', 'page', 'Priority Inbox page loaded');
  }, []);

  if (isAuthLoading || (!isAuthenticated && !isAuthLoading)) return null;

  return (
    <Layout title="Priority Inbox" onRefresh={refetch}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <StarIcon sx={{ color: '#f59e0b' }} />
          <Typography variant="body1" color="text.secondary">
            Showing top-priority notifications based on type weight and recency
          </Typography>
        </Box>

        <FormControl size="small" sx={{ minWidth: 130 }}>
          <InputLabel id="topn-label">Show Top</InputLabel>
          <Select
            labelId="topn-label"
            value={topN}
            label="Show Top"
            onChange={(e: SelectChangeEvent<number>) => {
              setTopN(Number(e.target.value));
            }}
            sx={{ borderRadius: 2, backgroundColor: 'background.paper' }}
          >
            {PRIORITY_TOP_N_OPTIONS.map((n) => (
              <MenuItem key={n} value={n}>
                Top {n}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Priority Logic Explanation */}
      <Alert severity="info" sx={{ mb: 3 }} icon={<StarIcon />}>
        <strong>Priority Formula:</strong> Placement (×3) &gt; Result (×2) &gt; Event (×1) · Ties broken by newest timestamp
      </Alert>

      <Divider sx={{ mb: 2 }} />

      {/* Content */}
      {error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : loading ? (
        <LoadingSkeleton count={topN} />
      ) : priorityNotifications.length === 0 ? (
        <EmptyState message="No priority notifications found." onRetry={refetch} />
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {priorityNotifications.map((n, idx) => (
            <Box key={n.ID} sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
              {/* Rank badge */}
              <Box
                sx={{
                  minWidth: 32,
                  height: 32,
                  borderRadius: '50%',
                  background:
                    idx === 0
                      ? 'linear-gradient(135deg, #f59e0b, #d97706)'
                      : idx === 1
                      ? 'linear-gradient(135deg, #9ca3af, #6b7280)'
                      : idx === 2
                      ? 'linear-gradient(135deg, #cd7c2f, #a16207)'
                      : '#e5e7eb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mt: 1,
                  flexShrink: 0,
                }}
              >
                <Typography variant="caption" fontWeight={800} sx={{ color: idx <= 2 ? '#fff' : '#6b7280' }}>
                  {idx + 1}
                </Typography>
              </Box>

              <Box sx={{ flex: 1 }}>
                <NotificationCard
                  notification={n}
                  isViewed={viewedIds.has(n.ID)}
                  showPriority
                  onView={markViewed}
                />
              </Box>
            </Box>
          ))}
        </Box>
      )}
    </Layout>
  );
}
