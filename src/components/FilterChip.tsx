import { Flex } from '@radix-ui/themes';
import { Cross2Icon } from '@radix-ui/react-icons';

interface FilterChipProps {
  label: string;
  value: string;
  onRemove: () => void;
}

export function FilterChip({ label, value, onRemove }: FilterChipProps) {
  return (
    <Flex 
      align="center" 
      gap="2" 
      style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        border: '1px solid #2a2a2d',
        borderRadius: '8px',
        padding: '6px 10px 6px 14px',
        fontSize: '14px',
        transition: 'all 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = '#444';
        e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '#2a2a2d';
        e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
      }}
    >
      <span style={{ color: '#999', fontWeight: '400' }}>{label}</span>
      <span style={{ color: '#fff', fontWeight: '500' }}>{value}</span>
      <button
        onClick={onRemove}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '2px',
          display: 'flex',
          alignItems: 'center',
          color: '#666',
          transition: 'color 0.2s',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
        onMouseLeave={(e) => (e.currentTarget.style.color = '#666')}
      >
        <Cross2Icon width="14" height="14" />
      </button>
    </Flex>
  );
}

