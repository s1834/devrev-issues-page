import { Dialog, IconButton, Flex, Text, Box, Checkbox, TextField, Tooltip } from '@radix-ui/themes';
import { ArrowUpIcon, ArrowDownIcon, MagnifyingGlassIcon } from '@radix-ui/react-icons';
import { useState } from 'react';

export function SortDialog() {
  const [open, setOpen] = useState(false);

  const sortOptions = [
    'Category (AI Predicted)',
    'Close date',
    'Created date',
    'Customer Impact',
    'Last Internal Message',
    'Modified date',
    'Next OLA Target',
    'Priority',
    'Source Created Date',
    'Source Modified Date',
    'Stage',
    'Start date',
    'Target Close Date',
    'Target Start Date',
    'Team',
    'Title',
  ];

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Tooltip content="Sort" side="bottom">
        <Dialog.Trigger>
          <IconButton 
            variant="ghost" 
            size="3"
            className={open ? "rt-IconButton active" : "rt-IconButton"}
            style={{ 
              cursor: 'pointer',
              padding: '10px'
            }}
          >
            <Flex direction="column" align="center" gap="0" style={{ marginTop: '-3px' }}>
              <ArrowUpIcon height="12" width="12" style={{ marginBottom: '-4px', color: '#fff' }} />
              <ArrowDownIcon height="12" width="12" style={{ color: '#fff' }} />
            </Flex>
          </IconButton>
        </Dialog.Trigger>
      </Tooltip>

      <Dialog.Content style={{ maxWidth: 500, position: 'fixed', top: '60px', right: '380px', padding: '32px' }}>
        <Dialog.Title style={{ marginBottom: '24px', fontSize: '20px' }}>Sort</Dialog.Title>
        
        <Box>
          <TextField.Root
            placeholder="Search"
            size="3"
            style={{ marginBottom: '20px' }}
          >
            <TextField.Slot>
              <MagnifyingGlassIcon height="18" width="18" style={{ color: '#6E76E5' }} />
            </TextField.Slot>
          </TextField.Root>

          <Flex direction="column" gap="3" style={{ maxHeight: '450px', overflowY: 'auto' }}>
            {sortOptions.map((option) => (
              <label key={option}>
                <Flex align="center" gap="3" style={{ padding: '12px 10px', cursor: 'pointer', borderRadius: '8px' }}>
                  <Checkbox size="2" />
                  <Text size="3">{option}</Text>
                </Flex>
              </label>
            ))}
          </Flex>
        </Box>
      </Dialog.Content>
    </Dialog.Root>
  );
}

