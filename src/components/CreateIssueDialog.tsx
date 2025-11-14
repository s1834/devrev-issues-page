import { Dialog, Button, TextField, Select, Flex, Tooltip } from '@radix-ui/themes';
import { PlusIcon } from '@radix-ui/react-icons';
import { useState } from 'react';

interface CreateIssueDialogProps {
  onCreateIssue?: (issue: {
    title: string;
    owner: string;
    classification: string | null;
    creationAgentId: string | null;
  }) => void;
}

export function CreateIssueDialog({ onCreateIssue }: CreateIssueDialogProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [owner, setOwner] = useState('');
  const [classification, setClassification] = useState<string | null>(null);
  
  const handleSubmit = () => {
    if (!title.trim()) {
      alert('Title is required');
      return;
    }

    if (!owner.trim()) {
      alert('Owner is required');
      return;
    }
    // CREATE ISSUE
    onCreateIssue?.({
      title: title.trim(),
      owner: owner.trim(),
      classification: classification || null,
      creationAgentId: null,
    });
    setTitle('');
    setOwner('');
    setClassification(null);
    setOpen(false);
  };
  
  const handleCancel = () => {
    setTitle('');
    setOwner('');
    setClassification(null);
    setOpen(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Tooltip content="Create new issue" side="bottom">
        <Dialog.Trigger>
          <Button 
            size="3" 
            style={{ 
              backgroundColor: '#5B63D1',
              cursor: 'pointer',
              padding: '10px 16px'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#6E76E5'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#5B63D1'}
          >
            <PlusIcon width="18" height="18" /> Issue
          </Button>
        </Dialog.Trigger>
      </Tooltip>

      <Dialog.Content style={{ maxWidth: 520, position: 'fixed', top: '60px', right: '20px', padding: '32px' }}>
      <Dialog.Title style={{ marginBottom: '12px', fontSize: '20px' }}>Create New Issue</Dialog.Title>
      <Dialog.Description size="3" style={{ marginBottom: '24px' }}>
        Add a new issue to the list.
      </Dialog.Description>

      <Flex direction="column" gap="5">
        <label>
          <div style={{ marginBottom: '8px', fontSize: '15px', fontWeight: '500' }}>
            Title *
          </div>
          <TextField.Root
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter issue title"
            size="3"
          />
        </label>

        <label>
          <div style={{ marginBottom: '8px', fontSize: '15px', fontWeight: '500' }}>
            Owner *
          </div>
          <TextField.Root
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            placeholder="Enter owner name"
            size="3"
          />
        </label>

        <label>
          <div style={{ marginBottom: '8px', fontSize: '15px', fontWeight: '500' }}>
            Classification
          </div>
          <Select.Root value={classification || ''} onValueChange={setClassification}>
            <Select.Trigger placeholder="Select classification" style={{ width: '100%', height: '40px', fontSize: '15px' }} />
            <Select.Content>
              <Select.Item value="Bug">Bug</Select.Item>
              <Select.Item value="Feature">Feature</Select.Item>
              <Select.Item value="Enhancement">Enhancement</Select.Item>
              <Select.Item value="Documentation">Documentation</Select.Item>
            </Select.Content>
          </Select.Root>
        </label>

        <Flex gap="3" mt="6" justify="end">
          <Dialog.Close>
            <Button variant="soft" color="gray" onClick={handleCancel} size="3">
              Cancel
            </Button>
          </Dialog.Close>
          <Button onClick={handleSubmit} size="3">
            Create Issue
          </Button>
        </Flex>
      </Flex>
    </Dialog.Content>
    </Dialog.Root>
  );
}