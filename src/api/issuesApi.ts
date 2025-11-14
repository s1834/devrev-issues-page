import { Issue } from '../types/issue';

const API_URL = 'http://localhost:3001/api/issues';

export const issuesApi = {
    getIssues: async (sortBy?: string, order?: string): Promise<Issue[]> => {
        let url = API_URL;
        if(sortBy && order) {
            url += `?sortBy=${sortBy}&order=${order}`;
        }
        const response = await fetch(url);
        if(!response.ok) {
            throw new Error('Failed to fetch issues');
        }
        return response.json();
    },
    deleteIssue: async (id: string): Promise<{ success: boolean; message: string }> => {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
        });
        if(!response.ok) {
            throw new Error('Failed to delete issue');
        }
        return response.json();
    },
    createIssue: async (issue: {
        title: string;
        owner: string;
        classification: string | null;
        creationAgentId: string | null;
    }): Promise<Issue> => {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(issue),
        });
        if(!response.ok) {
            throw new Error('Failed to create issue');
        }
        return response.json();
    }
};