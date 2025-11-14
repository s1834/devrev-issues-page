import { TextField, IconButton, Box, Tooltip } from '@radix-ui/themes';
import { MagnifyingGlassIcon } from '@radix-ui/react-icons';
import { useState, useEffect, useRef } from 'react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchInput({ value, onChange, placeholder }: SearchInputProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
    if (isExpanded) {
      onChange('');
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        if (isExpanded) {
          setIsExpanded(false);
          onChange('');
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isExpanded, onChange]);

  return (
    <div ref={searchRef}>
      {isExpanded ? (
        <Box maxWidth="200px">
          <TextField.Root
            placeholder={placeholder || "Search..."}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            size="2"
            autoFocus
            style={{ borderRadius: '8px' }}
          >
            <TextField.Slot>
              <MagnifyingGlassIcon height="16" width="16" />
            </TextField.Slot>
          </TextField.Root>
        </Box>
      ) : (
        <Tooltip content="Search" side="bottom">
          <IconButton
            variant="ghost"
            size="3"
            onClick={handleToggle}
            className="rt-IconButton"
            style={{ cursor: 'pointer', color: '#fff', padding: '10px' }}
          >
            <MagnifyingGlassIcon height="18" width="18" />
          </IconButton>
        </Tooltip>
      )}
    </div>
  );
}