import React, { useState, useEffect } from 'react';
import { Table, Checkbox, Flex, Text, Avatar } from '@radix-ui/themes';
import { CaretSortIcon } from '@radix-ui/react-icons';
import { Issue } from '../types/issue';

interface IssuesTableProps {
  issues: Issue[];
  searchQuery?: string;
  onSelectionChange?: (selectedIds: string[]) => void;
  selectedIds?: string[];
}

type SortField = 'id' | 'createdDate' | 'classification' | 'creationAgentId' | 'owner';
type SortDirection = 'asc' | 'desc' | null;

export const IssuesTable: React.FC<IssuesTableProps> = ({ 
  issues, 
  searchQuery, 
  onSelectionChange,
  selectedIds: externalSelectedIds = []
}) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<SortField | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);
  
  useEffect(() => {
    setSelectedIds(new Set(externalSelectedIds));
  }, [externalSelectedIds]);
  
  const itemsPerPage = 20;

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : sortDirection === 'desc' ? null : 'asc');
      if (sortDirection === 'desc') setSortField(null);
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedIssues = React.useMemo(() => {
    if (!sortField || !sortDirection) return issues;
    
    return [...issues].sort((a, b) => {
      let aVal: any = a[sortField];
      let bVal: any = b[sortField];
      
      if (sortField === 'createdDate') {
        aVal = new Date(aVal).getTime();
        bVal = new Date(bVal).getTime();
      }
      
      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [issues, sortField, sortDirection]);

  const filteredIssues = sortedIssues.filter(issue => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      issue.id.toLowerCase().includes(query) ||
      issue.title.toLowerCase().includes(query)
    );
  });

  const totalPages = Math.ceil(filteredIssues.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedIssues = filteredIssues.slice(startIndex, startIndex + itemsPerPage);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const allIds = new Set(paginatedIssues.map(issue => issue.id));
      setSelectedIds(allIds);
      onSelectionChange?.(Array.from(allIds));
    } else {
      setSelectedIds(new Set());
      onSelectionChange?.([]);
    }
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    const newSelected = new Set(selectedIds);
    if (checked) {
      newSelected.add(id);
    } else {
      newSelected.delete(id);
    }
    setSelectedIds(newSelected);
    onSelectionChange?.(Array.from(newSelected));
  };

  const allSelected = paginatedIssues.length > 0 && paginatedIssues.every(issue => selectedIds.has(issue.id));

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    
    const timeString = date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
    
    if (isToday) {
      return `Today, ${timeString}`;
    } else {
      const dateStr = date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
      return `${dateStr}, ${timeString}`;
    }
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      '#6E76E5',
      '#E5484D', 
      '#30A46C', 
      '#3E63DD',
      '#FFB224', 
      '#AB4ABA',
      '#0091FF',
      '#F76B15',
      '#46A758',
      '#8E4EC6',
    ];
    
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <div style={{ 
      marginLeft: '24px', 
      marginRight: '24px',
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      minHeight: 0
    }}>
      <div style={{ 
        flex: 1, 
        overflow: 'auto',
        backgroundColor: '#111113'
      }}>
        <Table.Root variant="surface" style={{ width: '100%', backgroundColor: '#111113' }}>
          <Table.Header>
            <Table.Row style={{ borderBottom: '1px solid #1f1f23', backgroundColor: '#111113' }}>
              <Table.ColumnHeaderCell style={{ width: '50px', padding: '12px 16px', backgroundColor: '#111113' }}>
                <Checkbox
                  checked={allSelected}
                  onCheckedChange={handleSelectAll}
                  style={{ cursor: 'pointer' }}
                />
              </Table.ColumnHeaderCell>
              
              <Table.ColumnHeaderCell style={{ padding: '12px 16px', minWidth: '400px', backgroundColor: '#111113' }}>
                <Flex align="center" gap="2" style={{ cursor: 'pointer' }} onClick={() => handleSort('id')}>
                  <Text size="2" weight="medium" style={{ color: '#888' }}>Items</Text>
                  <CaretSortIcon style={{ color: '#888' }} />
                </Flex>
              </Table.ColumnHeaderCell>
              
              <Table.ColumnHeaderCell style={{ padding: '12px 16px', width: '180px', backgroundColor: '#111113' }}>
                <Flex align="center" gap="2" style={{ cursor: 'pointer' }} onClick={() => handleSort('createdDate')}>
                  <Text size="2" weight="medium" style={{ color: '#888' }}>Created date</Text>
                  <CaretSortIcon style={{ color: '#888' }} />
                </Flex>
              </Table.ColumnHeaderCell>
              
              <Table.ColumnHeaderCell style={{ padding: '12px 16px', width: '160px', backgroundColor: '#111113' }}>
                <Flex align="center" gap="2" style={{ cursor: 'pointer' }} onClick={() => handleSort('classification')}>
                  <Text size="2" weight="medium" style={{ color: '#888' }}>Classification</Text>
                  <CaretSortIcon style={{ color: '#888' }} />
                </Flex>
              </Table.ColumnHeaderCell>
              
              <Table.ColumnHeaderCell style={{ padding: '12px 16px', width: '180px', backgroundColor: '#111113' }}>
                <Flex align="center" gap="2" style={{ cursor: 'pointer' }} onClick={() => handleSort('creationAgentId')}>
                  <Text size="2" weight="medium" style={{ color: '#888' }}>Creation agent ID</Text>
                  <CaretSortIcon style={{ color: '#888' }} />
                </Flex>
              </Table.ColumnHeaderCell>
              
              <Table.ColumnHeaderCell style={{ padding: '12px 16px', width: '150px', backgroundColor: '#111113' }}>
                <Flex align="center" gap="2" style={{ cursor: 'pointer' }} onClick={() => handleSort('owner')}>
                  <Text size="2" weight="medium" style={{ color: '#888' }}>Owner</Text>
                  <CaretSortIcon style={{ color: '#888' }} />
                </Flex>
              </Table.ColumnHeaderCell>
            </Table.Row>
          </Table.Header>

          <Table.Body>
            {paginatedIssues.map((issue, index) => (
              <Table.Row 
                key={issue.id}
                style={{ 
                  borderBottom: index === paginatedIssues.length - 1 ? 'none' : '1px solid #1f1f23',
                  backgroundColor: selectedIds.has(issue.id) ? 'rgba(110, 118, 229, 0.08)' : '#111113'
                }}
              >
                <Table.Cell style={{ padding: '12px 16px', backgroundColor: 'transparent' }}>
                  <Checkbox
                    checked={selectedIds.has(issue.id)}
                    onCheckedChange={(checked) => handleSelectRow(issue.id, checked as boolean)}
                    style={{ cursor: 'pointer' }}
                  />
                </Table.Cell>
                
                <Table.Cell style={{ padding: '12px 16px', backgroundColor: 'transparent' }}>
                  <Flex align="center" gap="2" style={{ minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        display: 'inline-block',
                        backgroundColor: 'rgba(91, 106, 208, 0.2)',
                        color: '#9BA5E5',
                        padding: '3px 8px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: '600',
                        letterSpacing: '0.3px',
                        whiteSpace: 'nowrap',
                        flexShrink: 0,
                        border: '1px solid rgba(91, 106, 208, 0.3)'
                      }}
                    >
                      {issue.id}
                    </div>
                    <Text 
                      size="2" 
                      style={{ 
                        color: '#E1E1E3', 
                        lineHeight: '1.5',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {issue.title}
                    </Text>
                  </Flex>
                </Table.Cell>
                
                <Table.Cell style={{ padding: '12px 16px', backgroundColor: 'transparent' }}>
                  <Text size="2" style={{ color: '#B8B8B8' }}>
                    {formatDate(issue.createdDate)}
                  </Text>
                </Table.Cell>
                
                <Table.Cell style={{ padding: '12px 16px', backgroundColor: 'transparent' }}>
                  <Text size="2" style={{ color: '#B8B8B8' }}>
                    {issue.classification || '-'}
                  </Text>
                </Table.Cell>
                
                <Table.Cell style={{ padding: '12px 16px', backgroundColor: 'transparent' }}>
                  <Text size="2" style={{ color: '#B8B8B8' }}>
                    {issue.creationAgentId || '-'}
                  </Text>
                </Table.Cell>
                
                <Table.Cell style={{ padding: '12px 16px', backgroundColor: 'transparent' }}>
                  {issue.owner ? (
                    <Flex align="center" gap="2" style={{ minWidth: 0, flex: 1 }}>
                      <Avatar
                        size="1"
                        fallback={issue.owner.substring(0, 2).toUpperCase()}
                        style={{
                          backgroundColor: getAvatarColor(issue.owner),
                          color: '#fff',
                          fontSize: '10px',
                          flexShrink: 0
                        }}
                      />
                      <Text 
                        size="2" 
                        style={{ 
                          color: '#B8B8B8', 
                          fontSize: '13px',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        {issue.owner}
                      </Text>
                    </Flex>
                  ) : (
                    <Text size="2" style={{ color: '#666' }}>-</Text>
                  )}
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </div>

      {/* Pagination */}
      <Flex 
        align="center" 
        justify="end" 
        gap="2"
        style={{ 
          padding: '16px 0',
          marginTop: '8px'
        }}
      >
        {currentPage > 1 && (
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            style={{
              background: 'none',
              border: 'none',
              color: '#B8B8B8',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '400',
              padding: '4px 8px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              transition: 'color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#B8B8B8'}
          >
            &lt; Prev
          </button>
        )}
        
        {currentPage < totalPages && totalPages > 0 && (
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            style={{
              background: 'none',
              border: 'none',
              color: '#B8B8B8',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '400',
              padding: '4px 8px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              transition: 'color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#B8B8B8'}
          >
            Next &gt;
          </button>
        )}
      </Flex>
    </div>
  );
};
