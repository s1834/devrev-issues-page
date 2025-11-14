import { Flex } from '@radix-ui/themes';
import { BarChartIcon, ClockIcon, PlusIcon } from '@radix-ui/react-icons';
import { FilterChip } from './FilterChip';
import { FilterDialog } from './FilterDialog';

export interface Filter {
  id: string;
  label: string;
  value: string;
}

interface FilterBarProps {
  filters: Filter[];
  onRemoveFilter: (id: string) => void;
  onClearAll: () => void;
  onAddFilter?: () => void;
  selectedFilterTypes?: string[];
  onToggleFilterType?: (filterId: string) => void;
}

export function FilterBar({ 
  filters, 
  onRemoveFilter, 
  onClearAll, 
  onAddFilter,
  selectedFilterTypes = [],
  onToggleFilterType = () => {}
}: FilterBarProps) {
  return (
    <Flex 
      align="center" 
      gap="3" 
      style={{ 
        padding: '16px 0',
        marginBottom: '24px',
        marginLeft: '24px',
        marginRight: '24px',
      }}
    >
      <Flex gap="2" style={{ marginRight: '8px' }}>
        <button
          style={{
            background: 'none',
            border: '1px solid #2a2a2d',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#888',
            fontSize: '14px',
            transition: 'all 0.2s',
          }}
          title="View mentions"
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#444';
            e.currentTarget.style.color = '#fff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#2a2a2d';
            e.currentTarget.style.color = '#888';
          }}
        >
          @
        </button>
        <button
          style={{
            background: 'none',
            border: '1px solid #2a2a2d',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#888',
            transition: 'all 0.2s',
          }}
          title="View analytics"
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#444';
            e.currentTarget.style.color = '#fff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#2a2a2d';
            e.currentTarget.style.color = '#888';
          }}
        >
          <BarChartIcon width="16" height="16" />
        </button>
        <button
          style={{
            background: 'none',
            border: '1px solid #2a2a2d',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#888',
            transition: 'all 0.2s',
          }}
          title="View timeline"
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#444';
            e.currentTarget.style.color = '#fff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#2a2a2d';
            e.currentTarget.style.color = '#888';
          }}
        >
          <ClockIcon width="16" height="16" />
        </button>
      </Flex>

      {filters.map((filter) => (
        <FilterChip
          key={filter.id}
          label={filter.label}
          value={filter.value}
          onRemove={() => onRemoveFilter(filter.id)}
        />
      ))}

      <FilterDialog
        selectedFilters={selectedFilterTypes}
        onToggleFilter={onToggleFilterType}
        onClearAll={() => {}}
        onApplyFilters={onAddFilter ? () => onAddFilter() : undefined}
      />

      {filters.length > 0 && (
        <button
          style={{
            background: 'none',
            border: '1px solid #2a2a2d',
            borderRadius: '8px',
            padding: '8px 12px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            color: '#888',
            fontSize: '14px',
            transition: 'all 0.2s',
          }}
          onClick={onClearAll}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#444';
            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#2a2a2d';
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          Clear
        </button>
      )}
    </Flex>
  );
}