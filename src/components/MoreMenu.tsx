import { DropdownMenu, IconButton, Badge, Flex, Text, Switch, Tooltip } from '@radix-ui/themes';
import { DotsVerticalIcon, DownloadIcon, BarChartIcon, ChevronRightIcon, MagicWandIcon } from '@radix-ui/react-icons';
import { useState } from 'react';

export function MoreMenu() {
    const [open, setOpen] = useState(false);

    const handleExportCSV = () => {
        console.log('Export as CSV');
        alert('CSV export feature coming soon!!');
    };
    
    const handleExportJSON = () => {
        console.log('Export as JSON');
        alert('JSON export feature coming soon!!');
    };

    const handleCreateReport = () => {
        console.log('Create New Report');
        alert('Reporting feature coming soon!!');
    };

    const handleViewReports = () => {
        console.log('View Past Reports');
        alert('Reporting feature coming soon!!');
    };

    const handleSmartCluster = (checked: boolean) => {
        console.log('Smart Cluster toggled:', checked);
    };

    return (
        // THREE DOTS MENU 
        <DropdownMenu.Root open={open} onOpenChange={setOpen}>
            <Tooltip content="More options" side="bottom">
                <DropdownMenu.Trigger>
                    <IconButton 
                        variant="ghost" 
                        size="3" 
                        className={open ? "rt-IconButton active" : "rt-IconButton"}
                        style={{ cursor: 'pointer', color: '#fff', padding: '10px' }}
                    >
                        <DotsVerticalIcon width="18" height="18" />
                    </IconButton>
                </DropdownMenu.Trigger>
            </Tooltip>

            <DropdownMenu.Content style={{ minWidth: '300px', position: 'fixed', top: '10px', right: '10px', padding: '16px' }}>
                <DropdownMenu.Label style={{ padding: '10px 14px' }}>
                    <Text size="2" weight="bold" style={{ color: '#888' }}>Export view</Text>
                </DropdownMenu.Label>
                
                <DropdownMenu.Item onSelect={handleExportCSV} style={{ padding: '12px 14px' }}>
                    <Flex align="center" justify="between" style={{ width: '100%' }}>
                        <Flex align="center" gap="3">
                            <DownloadIcon width="18" height="18" style={{ color: '#6E76E5' }} />
                            <Text size="3">Export as CSV</Text>
                        </Flex>
                        <ChevronRightIcon width="18" height="18" style={{ color: '#6E76E5' }} />
                    </Flex>
                </DropdownMenu.Item>

                <DropdownMenu.Item onSelect={handleExportJSON} style={{ padding: '12px 14px' }}>
                    <Flex align="center" justify="between" style={{ width: '100%' }}>
                        <Flex align="center" gap="3">
                            <DownloadIcon width="18" height="18" style={{ color: '#6E76E5' }} />
                            <Text size="3">Export as JSON</Text>
                        </Flex>
                        <ChevronRightIcon width="18" height="18" style={{ color: '#6E76E5' }} />
                    </Flex>
                </DropdownMenu.Item>

                <DropdownMenu.Separator />

                <DropdownMenu.Label style={{ padding: '10px 14px' }}>
                    <Text size="2" weight="bold" style={{ color: '#888' }}>Reporting</Text>
                </DropdownMenu.Label>

                <DropdownMenu.Item onSelect={handleCreateReport} style={{ padding: '12px 14px' }}>
                    <Flex align="center" gap="3">
                        <BarChartIcon width="18" height="18" style={{ color: '#6E76E5' }} />
                        <Text size="3">Create New Report</Text>
                    </Flex>
                </DropdownMenu.Item>

                <DropdownMenu.Item onSelect={handleViewReports} style={{ padding: '12px 14px' }}>
                    <Flex align="center" justify="between" style={{ width: '100%' }}>
                        <Flex align="center" gap="3">
                            <BarChartIcon width="18" height="18" style={{ color: '#6E76E5' }} />
                            <Text size="3">View Past Reports</Text>
                        </Flex>
                        <ChevronRightIcon width="18" height="18" style={{ color: '#6E76E5' }} />
                    </Flex>
                </DropdownMenu.Item>

                <DropdownMenu.Separator />

                <Flex align="center" justify="between" style={{ padding: '12px 14px' }}>
                    <Flex align="center" gap="3">
                        <MagicWandIcon width="18" height="18" style={{ color: '#6E76E5' }} />
                        <Text size="3">Smart Cluster</Text>
                        <Badge color="blue" size="2">BETA</Badge>
                    </Flex>
                    <Switch size="2" onCheckedChange={handleSmartCluster} />
                </Flex>
            </DropdownMenu.Content>
        </DropdownMenu.Root>
    );
}