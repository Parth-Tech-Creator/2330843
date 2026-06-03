// pages/index.tsx
import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  CardActionArea,
  Divider,
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import WorkIcon from '@mui/icons-material/Work';
import SchoolIcon from '@mui/icons-material/School';
import EventIcon from '@mui/icons-material/Event';
import StarIcon from '@mui/icons-material/Star';
import FilterListIcon from '@mui/icons-material/FilterList';
import InboxIcon from '@mui/icons-material/Inbox';
import { Layout } from '@/components/Layout';
import { StatisticsCard } from '@/components/StatisticsCard';
import { NotificationCard } from '@/components/NotificationCard';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { useNotifications } from '@/hooks/useNotifications';
import { useAuth } from '@/state/authContext';
import { Log } from '@/middleware/logger';

const STATS_CONFIG = [
  { key: 'total', label: 'Total Notifications', icon: <NotificationsIcon />, color: '#1976d2' },
  { key: 'placement', label: 'Placement', icon: <WorkIcon />, color: '#7c3aed' },
  { key: 'result', label: 'Results', icon: <SchoolIcon />, color: '#388e3c' },
  { key: 'event', label: 'Events', icon: <EventIcon />, color: '#f57c00' },
  { key: 'unread', label: 'Unread', icon: <StarIcon />, color: '#e11d48' },
] as const;

const QUICK_ACCESS = [
  { label: 'All Notifications', icon: <NotificationsIcon />, href: '/notifications', color: '#1976d2', desc: 'Browse every notification' },
  { label: 'Priority Inbox', icon: <StarIcon />, href: '/priority', color: '#7c3aed', desc: 'Top priority items first' },
  { label: 'Filter Notifications', icon: <FilterListIcon />, href: '/notifications', color: '#f57c00', desc: 'Search & filter by type' },
];

export default function Dashboard() {
  const { isAuthenticated, isAuthLoading } = useAuth();
  const router = useRouter();
  const { stats, recent, loading, error, viewedIds, markViewed, refetch } = useNotifications();

  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) {
      router.replace('/login');
    }
  }, [isAuthenticated, isAuthLoading]);

  useEffect(() => {
    Log('frontend', 'info', 'page', 'Dashboard page loaded');
  }, []);

  if (isAuthLoading || (!isAuthenticated && !isAuthLoading)) return null;

  return (
    <Layout title="Dashboard" onRefresh={refetch}>
      {/* Stats */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom sx={{ fontFamily: '"Syne", sans-serif' }}>
          Overview
        </Typography>
        {loading && stats.total === 0 ? (
          <LoadingSkeleton variant="dashboard" />
        ) : (
          <Grid container spacing={2}>
            {STATS_CONFIG.map(({ key, label, icon, color }) => (
              <Grid item xs={12} sm={6} md={4} lg={2.4} key={key}>
                <StatisticsCard
                  label={label}
                  value={stats[key]}
                  icon={icon}
                  color={color}
                  loading={loading}
                />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      <Divider sx={{ my: 3 }} />

      {/* Quick Access */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom sx={{ fontFamily: '"Syne", sans-serif' }}>
          Quick Access
        </Typography>
        <Grid container spacing={2}>
          {QUICK_ACCESS.map((item) => (
            <Grid item xs={12} sm={4} key={item.label}>
              <Card
                elevation={0}
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  transition: 'all 0.2s',
                  '&:hover': { boxShadow: '0 8px 24px rgba(0,0,0,0.10)', transform: 'translateY(-2px)' },
                }}
              >
                <CardActionArea
                  onClick={() => router.push(item.href)}
                  sx={{ p: 2.5 }}
                  aria-label={item.label}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: '12px',
                        backgroundColor: `${item.color}18`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: item.color,
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Box>
                      <Typography fontWeight={700} fontSize="0.95rem">
                        {item.label}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {item.desc}
                      </Typography>
                    </Box>
                  </Box>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Divider sx={{ my: 3 }} />

      {/* Recent Notifications */}
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" fontWeight={700} sx={{ fontFamily: '"Syne", sans-serif' }}>
            Recent Notifications
          </Typography>
          <Typography
            variant="body2"
            color="primary"
            sx={{ cursor: 'pointer', fontWeight: 600 }}
            onClick={() => router.push('/notifications')}
            role="button"
            tabIndex={0}
            aria-label="View all notifications"
          >
            View All →
          </Typography>
        </Box>

        {error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : loading ? (
          <LoadingSkeleton count={5} />
        ) : recent.length === 0 ? (
          <EmptyState message="No notifications available." icon={<InboxIcon />} />
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {recent.map((n) => (
              <NotificationCard
                key={n.ID}
                notification={n}
                isViewed={viewedIds.has(n.ID)}
                onView={markViewed}
              />
            ))}
          </Box>
        )}
      </Box>
    </Layout>
  );
}
