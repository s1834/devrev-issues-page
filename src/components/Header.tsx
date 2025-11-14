import { Flex } from "@radix-ui/themes";
import { EditableTitle } from "./EditableTitle";
import { SearchInput } from "./SearchInput";
import { FilterButton } from "./FilterButton";
import { CustomizeButton } from "./CustomizeButton";
import { MoreMenu } from "./MoreMenu";
import { CreateIssueDialog } from "./CreateIssueDialog";
import { SortDialog } from "./SortDialog";

interface HeaderProps {
  title: string;
  onTitleChange: (newTitle: string) => void;
  totalIssues: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCreateIssue?: (issue: {
    title: string;
    owner: string;
    classification: string | null;
    creationAgentId: string | null;
  }) => void;
  onFilterToggle?: () => void;
  showFilterBar?: boolean;
}

export function Header({
  title,
  onTitleChange,
  totalIssues,
  searchQuery,
  onSearchChange,
  onCreateIssue,
  onFilterToggle,
  showFilterBar,
}: HeaderProps) {
  return (
    <Flex
      justify="between"
      align="center"
      style={{
        marginBottom: "20px",
        marginLeft: "24px",
        marginRight: "24px",
        marginTop: "24px",
      }}
    >
      <Flex gap="3" align="center">
        <EditableTitle title={title} onTitleChange={onTitleChange} />
        <span
          style={{
            color: "#888",
            fontSize: "16px",
            fontWeight: "400",
          }}
        >
          {totalIssues}
        </span>
      </Flex>

      <Flex gap="5" align="center">
        <SearchInput value={searchQuery} onChange={onSearchChange} />
        <SortDialog />
        <FilterButton onClick={onFilterToggle || (() => {})} isActive={showFilterBar} />
        <CustomizeButton />
        <MoreMenu />
        <CreateIssueDialog onCreateIssue={onCreateIssue} />
      </Flex>
    </Flex>
  );
}
