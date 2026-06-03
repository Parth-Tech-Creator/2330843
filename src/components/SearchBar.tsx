// components/SearchBar.tsx
import React, { memo, useState } from 'react';
import { TextField, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useDebounce } from '@/hooks/useDebounce';
import { useEffect } from 'react';

interface Props {
  value: string;
  onChange: (q: string) => void;
  placeholder?: string;
}

export const SearchBar = memo(function SearchBar({ value, onChange, placeholder = 'Search notifications...' }: Props) {
  const [local, setLocal] = useState(value);
  const debounced = useDebounce(local, 350);

  useEffect(() => {
    if (debounced !== value) onChange(debounced);
  }, [debounced]);

  useEffect(() => {
    setLocal(value);
  }, [value]);

  return (
    <TextField
      fullWidth
      size="small"
      value={local}
      onChange={(e) => setLocal(e.target.value)}
      placeholder={placeholder}
      aria-label="Search notifications"
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon fontSize="small" sx={{ color: 'text.disabled' }} />
          </InputAdornment>
        ),
      }}
      sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: 2,
          backgroundColor: 'background.paper',
        },
      }}
    />
  );
});
