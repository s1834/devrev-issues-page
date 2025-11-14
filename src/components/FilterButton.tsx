import { IconButton, Tooltip } from '@radix-ui/themes';
import { FilterIcon } from './FilterIcon';

interface FilterButtonProps {
    onClick: () => void;
    isActive?: boolean;
}

export function FilterButton({ onClick, isActive }: FilterButtonProps) {
    return (
        <Tooltip content="Filters" side="bottom">
            <IconButton 
                variant="ghost" 
                size="3"
                className={isActive ? "rt-IconButton active" : "rt-IconButton"}
                onClick={onClick} 
                style={{ 
                    cursor: 'pointer',
                    color: '#fff',
                    padding: '10px'
                }}
            >
                <FilterIcon />
            </IconButton>
        </Tooltip>
    );
}