import { Dialog, IconButton, Flex, Text, TextField, Button, Checkbox } from '@radix-ui/themes';
import { PlusIcon, MagnifyingGlassIcon, CheckIcon, Cross2Icon } from '@radix-ui/react-icons';
import { useState, useEffect } from 'react';

interface FilterOption {
  id: string;
  label: string;
  category?: string;
}

interface FilterDialogProps {
  selectedFilters: string[];
  onToggleFilter: (filterId: string) => void;
  onClearAll: () => void;
  onApplyFilters?: (filterIds: string[]) => void;
}

export function FilterDialog({ selectedFilters, onToggleFilter, onApplyFilters }: FilterDialogProps) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [localSelectedFilters, setLocalSelectedFilters] = useState<string[]>(selectedFilters);

  
  useEffect(() => {
    if (open) {
      setLocalSelectedFilters(selectedFilters);
    }
  }, [open, selectedFilters]);

  const allFilters: FilterOption[] = [
    { id: 'created-date', label: 'Created date', category: 'date' },
    { id: 'work-type', label: 'Work type', category: 'classification' },
    { id: 'close-date', label: 'Close date', category: 'date' },
    { id: 'creation-agent-id', label: 'Creation agent ID', category: 'agent' },
    { id: 'created-by', label: 'Created by', category: 'user' },
    { id: 'source-created-date', label: 'Source Created Date', category: 'date' },
    { id: 'modified-date', label: 'Modified date', category: 'date' },
    { id: 'owner', label: 'Owner', category: 'user' },
    { id: 'classification', label: 'Classification', category: 'classification' },
    { id: 'target-close-date', label: 'Target Close Date', category: 'date' },
    { id: 'last-internal-message', label: 'Last Internal Message', category: 'message' },
    { id: 'customer-impact', label: 'Customer Impact', category: 'impact' },
    { id: 'next-ola-target', label: 'Next OLA Target', category: 'sla' },
  ];

  const filteredOptions = allFilters.filter((option) =>
    option.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedCount = localSelectedFilters.length;

  const handleClose = () => {
    setOpen(false);
    setSearchQuery('');
  };

  const handleToggle = (filterId: string) => {
    setLocalSelectedFilters(prev => {
      if (prev.includes(filterId)) {
        return prev.filter(id => id !== filterId);
      } else {
        return [...prev, filterId];
      }
    });
  };

  const handleApply = () => {
    localSelectedFilters.forEach(filterId => {
      if (!selectedFilters.includes(filterId)) {
        onToggleFilter(filterId);
      }
    });
    
    selectedFilters.forEach(filterId => {
      if (!localSelectedFilters.includes(filterId)) {
        onToggleFilter(filterId);
      }
    });
    
    if (onApplyFilters) {
      onApplyFilters(localSelectedFilters);
    }
    handleClose();
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger>
        <button
          style={{
            background: 'none',
            border: '1px solid #2a2a2d',
            borderRadius: '8px',
            padding: '8px 10px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#888',
            fontSize: '14px',
            transition: 'all 0.2s',
            minWidth: '36px',
            height: '36px',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#444';
            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#2a2a2d';
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
          title="Add filter"
        >
          <PlusIcon width="16" height="16" />
        </button>
      </Dialog.Trigger>

      <Dialog.Content 
        style={{ 
          maxWidth: 480, 
          padding: '0',
          borderRadius: '12px',
          maxHeight: '650px',
          overflow: 'hidden'
        }}
      >
        <Flex direction="column" style={{ height: '100%' }}>
          <Flex 
            direction="column" 
            gap="3" 
            style={{ 
              padding: '20px 24px',
              borderBottom: '1px solid #2a2a2d'
            }}
          >
            {localSelectedFilters.length > 0 && (
              <Flex wrap="wrap" gap="2">
                {localSelectedFilters.map((filterId) => {
                  const filter = allFilters.find(f => f.id === filterId);
                  if (!filter) return null;
                  return (
                    <Flex
                      key={filterId}
                      align="center"
                      gap="2"
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid #2a2a2d',
                        borderRadius: '6px',
                        padding: '4px 8px',
                        fontSize: '13px',
                      }}
                    >
                      <Text size="2" style={{ color: '#ccc' }}>{filter.label}</Text>
                      <Cross2Icon
                        width="14"
                        height="14"
                        style={{ cursor: 'pointer', color: '#888' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggle(filterId);
                        }}
                      />
                    </Flex>
                  );
                })}
              </Flex>
            )}

            {/* SEARCH BAR */}
            <TextField.Root
              placeholder="Search"
              size="2"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: '100%' }}
            >
              <TextField.Slot>
                <MagnifyingGlassIcon height="16" width="16" />
              </TextField.Slot>
            </TextField.Root>


            <Text size="2" style={{ color: '#888' }}>
              {selectedCount} selected
            </Text>
          </Flex>


          <Flex 
            direction="column" 
            style={{ 
              padding: '12px 0',
              overflowY: 'auto',
              maxHeight: '400px',
              flex: 1
            }}
          >
            {filteredOptions.map((option) => {
              const isSelected = localSelectedFilters.includes(option.id);
              return (
                <Flex
                  key={option.id}
                  align="center"
                  justify="between"
                  style={{
                    padding: '12px 24px',
                    cursor: 'pointer',
                    transition: 'background-color 0.2s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  onClick={() => handleToggle(option.id)}
                >
                  <Text 
                    size="3" 
                    style={{ 
                      color: isSelected ? '#fff' : '#ccc',
                      fontWeight: isSelected ? '500' : '400'
                    }}
                  >
                    {option.label}
                  </Text>
                  {isSelected && (
                    <CheckIcon width="18" height="18" style={{ color: '#6E76E5' }} />
                  )}
                </Flex>
              );
            })}
          </Flex>

          {/* FOOTER */}  
          <Flex
            justify="between"
            align="center"
            style={{
              padding: '16px 24px',
              borderTop: '1px solid #2a2a2d',
            }}
          >
            {selectedCount > 0 && (
              <Button
                variant="soft"
                color="gray"
                size="2"
                onClick={() => {
                  setLocalSelectedFilters([]);
                }}
                style={{ cursor: 'pointer' }}
              >
                Clear all
              </Button>
            )}
            <Button
              size="2"
              onClick={handleApply}
              style={{ 
                cursor: 'pointer',
                marginLeft: 'auto',
                backgroundColor: '#5B63D1'
              }}
            >
              Apply
            </Button>
          </Flex>
        </Flex>
      </Dialog.Content>
    </Dialog.Root>
  );
}

