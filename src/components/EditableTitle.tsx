import { useState } from "react";
import { Flex, Heading, TextField, IconButton} from '@radix-ui/themes';
import { Pencil1Icon } from "@radix-ui/react-icons";

interface EditableTitleProps {
    title: string;
    onTitleChange: (newTitle: string) => void;
}

export function EditableTitle({ title, onTitleChange }: EditableTitleProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [tempTitle, setTempTitle] = useState(title);

    const startEditing = () => {
        setTempTitle(title);
        setIsEditing(true);
    }

    const saveTitle = () => {
        if(tempTitle.trim()) {
            onTitleChange(tempTitle);
            setIsEditing(false);
        }
    }
    
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if(e.key === 'Enter') {
            saveTitle();
        } else if(e.key === 'Escape') {
            setIsEditing(false);
        }
    }

    return (
        <Flex align="center">
            {isEditing ? (
                <TextField.Root value={tempTitle} onChange={(e) => setTempTitle(e.target.value)} onBlur={saveTitle} onKeyDown={handleKeyDown} autoFocus size="2" style={{ fontSize: '16px', fontWeight: '500', minWidth: '200px' }} />
            ) : (
                <>
                <Heading size="5" onClick={startEditing} style={{ cursor: 'pointer', userSelect: 'none', fontWeight: '500' }}>{title}</Heading>
                <IconButton variant="ghost" onClick={startEditing} style={{ color: '#fff' }} className="editable-title-icon">
                    <Pencil1Icon />
                </IconButton>
                </>
            )}
        </Flex>
    );
}