// components/FilterPanel.tsx
import React, { memo } from 'react';
import { Box, FormControl, InputLabel, Select, MenuItem, SelectChangeEvent } from '@mui/material';
import { FilterOption, SortOption } from '@/types';
import { FILTER_OPTIONS, SORT_OPTIONS } from '@/constants';
import { PAGE_SIZE_OPTIONS } from '@/config/api';

interface Props {
  filter: FilterOption;
  sort: SortOption;
  limit: number;
  onFilterChange: (f: FilterOption) => void;
  onSortChange: (s: SortOption) => void;
  onLimitChange: (l: number) => void;
}

export const FilterPanel = memo(function FilterPanel({
  filter,
  sort,
  limit,
  onFilterChange,
  onSortChange,
  onLimitChange,
}: Props) {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        flexWrap: 'wrap',
        alignItems: 'center',
      }}
    >
      <FormControl size="small" sx={{ minWidth: 140 }}>
        <InputLabel id="filter-type-label">Type</InputLabel>
        <Select
          labelId="filter-type-label"
          value={filter}
          label="Type"
          onChange={(e: SelectChangeEvent) => onFilterChange(e.target.value as FilterOption)}
          sx={{ borderRadius: 2, backgroundColor: 'background.paper' }}
        >
          {FILTER_OPTIONS.map((opt) => (
            <MenuItem key={opt} value={opt}>
              {opt}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 160 }}>
        <InputLabel id="sort-label">Sort</InputLabel>
        <Select
          labelId="sort-label"
          value={sort}
          label="Sort"
          onChange={(e: SelectChangeEvent) => onSortChange(e.target.value as SortOption)}
          sx={{ borderRadius: 2, backgroundColor: 'background.paper' }}
        >
          {SORT_OPTIONS.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 130 }}>
        <InputLabel id="limit-label">Per Page</InputLabel>
        <Select
          labelId="limit-label"
          value={limit}
          label="Per Page"
          onChange={(e: SelectChangeEvent) => onLimitChange(Number(e.target.value))}
          sx={{ borderRadius: 2, backgroundColor: 'background.paper' }}
        >
          {PAGE_SIZE_OPTIONS.map((n) => (
            <MenuItem key={n} value={n}>
              {n} per page
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
});
