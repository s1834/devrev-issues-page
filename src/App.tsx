import { Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import "./App.css";
import { IssuesTable } from "./components/IssuesTable";
import { useState, useMemo } from "react";
import { Header } from "./components/Header";
import { useQuery } from "@tanstack/react-query";
import { issuesApi } from "./api/issuesApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FilterBar, Filter } from "./components/FilterBar";
import { SelectionToolbar } from "./components/SelectionToolbar";

function App() {
  const [pageTitle, setPageTitle] = useState("My vista");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIssueIds, setSelectedIssueIds] = useState<string[]>([]);
  const [showFilterBar, setShowFilterBar] = useState(true);
  const [selectedFilterTypes, setSelectedFilterTypes] = useState<string[]>([
    "created-date",
    "work-type",
  ]);

  const [filters, setFilters] = useState<Filter[]>([
    { id: "work-type", label: "Work type", value: "Issue" },
    {
      id: "target-date",
      label: "Target Close Date",
      value: "Jul 1 - Dec 31, 2025",
    },
    { id: "sprint", label: "Sprint", value: "Any of" },
  ]);

  const queryClient = useQueryClient();
  const {
    data: issues = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["issues"],
    queryFn: () => issuesApi.getIssues(),
  });

  // DELETE ISSUES
  const bulkDeleteMutation = useMutation({
    mutationFn: async (ids: string[]) => {
      const promises = ids.map((id) => issuesApi.deleteIssue(id));
      await Promise.all(promises);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["issues"] });
      setSelectedIssueIds([]);
    },
  });

  const handleBulkDelete = () => {
    if (selectedIssueIds.length === 0) {
      alert("No issues selected");
      return;
    }
    const confirmMsg = `Delete ${selectedIssueIds.length} issue(s)?`;
    if (window.confirm(confirmMsg)) {
      bulkDeleteMutation.mutate(selectedIssueIds);
    }
  };

  // CREATE ISSUE
  const createMutation = useMutation({
    mutationFn: issuesApi.createIssue,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["issues"] });
    },
  });

  const handleCreateIssue = (issue: {
    title: string;
    owner: string;
    classification: string | null;
    creationAgentId: string | null;
  }) => {
    createMutation.mutate(issue);
  };

  // FILTERS
  const handleRemoveFilter = (id: string) => {
    setFilters(filters.filter((f) => f.id !== id));
  };

  const handleClearAllFilters = () => {
    setFilters([]);
  };

  const handleAddFilter = () => {
    const newFilters: Filter[] = [];

    selectedFilterTypes.forEach((filterId) => {
      if (!filters.find((f) => f.id === filterId)) {
        let label = "";
        let value = "";

        switch (filterId) {
          case "created-date":
            label = "Created date";
            value = "Last 90 days";
            break;
          case "work-type":
            label = "Work type";
            value = "Issue";
            break;
          case "close-date":
            label = "Close date";
            value = "Any";
            break;
          case "owner":
            label = "Owner";
            value = "Any";
            break;
          case "classification":
            label = "Classification";
            value = "Any";
            break;
          default:
            label = filterId
              .split("-")
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(" ");
            value = "Any";
        }

        newFilters.push({ id: filterId, label, value });
      }
    });

    if (newFilters.length > 0) {
      setFilters([...filters, ...newFilters]);
    }
  };

  const handleFilterToggle = () => {
    setShowFilterBar(!showFilterBar);
  };

  const handleToggleFilterType = (filterId: string) => {
    setSelectedFilterTypes((prev) => {
      if (prev.includes(filterId)) {
        return prev.filter((id) => id !== filterId);
      } else {
        return [...prev, filterId];
      }
    });
  };

  const handleClearSelection = () => {
    setSelectedIssueIds([]);
  };

  const filteredIssues = useMemo(() => {
    let result = issues;

    if (searchQuery) {
      result = result.filter(
        (issue) =>
          issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          issue.id.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return result;
  }, [issues, searchQuery]);

  // LOADING
  if (isLoading) {
    return (
      <Theme appearance="dark">
        <div
          style={{
            padding: "24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "100vh",
            fontSize: "20px",
          }}
        >
          Loading issues....
        </div>
      </Theme>
    );
  }

  // ERROR
  if (error) {
    return (
      <Theme appearance="dark">
        <div
          style={{
            padding: "24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            minHeight: "100vh",
            gap: "16px",
            color: "#ff6b6b",
          }}
        >
          <div style={{ fontSize: "20px" }}>Error loading issues</div>
          <div style={{ fontSize: "14px", color: "#888" }}>
            Make sure backend is running on http://localhost:3001
          </div>
        </div>
      </Theme>
    );
  }

  // UI
  return (
    // DELETE ISSUES TOOLBAR
    <Theme appearance="dark">
      {selectedIssueIds.length > 0 && (
        <SelectionToolbar
          selectedCount={selectedIssueIds.length}
          onClearSelection={handleClearSelection}
          onBulkDelete={handleBulkDelete}
        />
      )}

      <div
        style={{
          paddingTop: selectedIssueIds.length > 0 ? "88px" : "24px",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* HEADER */}
        <Header
          title={pageTitle}
          onTitleChange={setPageTitle}
          totalIssues={filteredIssues.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onCreateIssue={handleCreateIssue}
          onFilterToggle={handleFilterToggle}
          showFilterBar={showFilterBar}
        />
        {/* FILTER BAR */}
        {showFilterBar && (
          <FilterBar
            filters={filters}
            onRemoveFilter={handleRemoveFilter}
            onClearAll={handleClearAllFilters}
            onAddFilter={handleAddFilter}
            selectedFilterTypes={selectedFilterTypes}
            onToggleFilterType={handleToggleFilterType}
          />
        )}
        {/* ISSUES TABLE */}
        <div
          style={{
            flex: 1,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <IssuesTable
            issues={filteredIssues}
            searchQuery={searchQuery}
            onSelectionChange={setSelectedIssueIds}
            selectedIds={selectedIssueIds}
          />
        </div>
      </div>
    </Theme>
  );
}

export default App;
