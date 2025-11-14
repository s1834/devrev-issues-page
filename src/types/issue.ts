export interface Issue {
  id: string;
  title: string;
  owner: string;
  createdDate: string;
  classification: string | null;
  creationAgentId: string | null;
}
