// pages/notifications/index.tsx
import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { Box, Typography, Divider } from '@mui/material';
import { Layout } from '@/components/Layout';
import { NotificationCard } from '@/components/NotificationCard';
import { FilterPanel } from '@/components/FilterPanel';
import { SearchBar } from '@/components/SearchBar';
import { PaginationBar } from '@/components/PaginationBar';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { useNotifications } from '@/hooks/useNotifications';
import { useAuth } from '@/state/authContext';
import { Log } from '@/middleware/logger';
import { FilterOption, SortOption } from '@/types';

export default function NotificationsPage() {
  const { isAuthenticated, isAuthLoading } = useAuth();
  const router = useRouter();
  const {
    notifications,
    total,
    totalPages,
    loading,
    error,
    filters,
    viewedIds,
    setFilter,
    setSearch,
    setSort,
    setPage,
    setLimit,
    markViewed,
    refetch,
  } = useNotifications();

  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) router.replace('/login');
  }, [isAuthenticated, isAuthLoading]);

  useEffect(() => {
    Log('frontend', 'info', 'page', 'All Notifications page loaded');
  }, []);

  if (isAuthLoading || (!isAuthenticated && !isAuthLoading)) return null;

  return (
    <Layout title="All Notifications" onRefresh={refetch}>
      {/* Controls */}
      <Box sx={{ mb: 3 }}>
        <Box sx={{ mb: 2 }}>
          <SearchBar value={filters.search} onChange={setSearch} />
        </Box>
        <FilterPanel
          filter={filters.type as FilterOption}
          sort={filters.sort as SortOption}
          limit={filters.limit}
          onFilterChange={setFilter}
          onSortChange={setSort}
          onLimitChange={setLimit}
        />
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Count */}
      {!loading && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {total} notification{total !== 1 ? 's' : ''} found
        </Typography>
      )}

      {/* Content */}
      {error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : loading ? (
        <LoadingSkeleton count={filters.limit} />
      ) : notifications.length === 0 ? (
        <EmptyState
          message={
            filters.search
              ? 'No search results found.'
              : filters.type !== 'All'
              ? `No ${filters.type} notifications found.`
              : 'No notifications available.'
          }
          subMessage="Try adjusting your filters or search query."
          onRetry={refetch}
        />
      ) : (
        <>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 3 }}>
            {notifications.map((n) => (
              <NotificationCard
                key={n.ID}
                notification={n}
                isViewed={viewedIds.has(n.ID)}
                onView={markViewed}
              />
            ))}
          </Box>
          <PaginationBar
            page={filters.page}
            totalPages={totalPages}
            total={total}
            limit={filters.limit}
            onPageChange={setPage}
          />
        </>
      )}
    </Layout>
  );
}
