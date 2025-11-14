import { Dialog, IconButton, Flex, Button, Text, Tooltip } from '@radix-ui/themes';
import { MixerHorizontalIcon } from '@radix-ui/react-icons';
import { useState } from 'react';

export function CustomizeButton() {
    const [open, setOpen] = useState(false);

    return (
        <Dialog.Root open={open} onOpenChange={setOpen}>
            <Tooltip content="Customize" side="bottom">
                <Dialog.Trigger>
                    <IconButton 
                        variant="ghost" 
                        size="3" 
                        className={open ? "rt-IconButton active" : "rt-IconButton"}
                        style={{ cursor: 'pointer', color: '#fff', padding: '10px' }}
                    >
                        <MixerHorizontalIcon width="18" height="18" />
                    </IconButton>
                </Dialog.Trigger>
            </Tooltip>

            <Dialog.Content style={{ maxWidth: 480, position: 'fixed', top: '60px', right: '280px', padding: '32px' }}>
                <Dialog.Title style={{ marginBottom: '24px', fontSize: '20px' }}>Customize</Dialog.Title>
                
                <Flex direction="column" gap="5" align="center" style={{ padding: '50px 0' }}>
                    <Text size="8" style={{ fontSize: '56px' }}>🚀🚀</Text>
                    <Text size="5" weight="bold">Coming Soon!</Text>
                    <Text size="3" color="gray" align="center">
                        Customize columns and views will be available in the next update.
                    </Text>
                </Flex>

                <Flex gap="3" mt="5" justify="end">
                    <Dialog.Close>
                        <Button variant="soft" color="gray" size="3">
                            Close
                        </Button>
                    </Dialog.Close>
                </Flex>
            </Dialog.Content>
        </Dialog.Root>
    );
}