// API Client for external services
// TypeScript version

interface ApiResponse {
    status: number;
    data: any;
    error?: string;
}

interface UserData {
    id: number;
    name: string;
    email: string;
}

class ApiClient {
    private baseUrl: string;
    private apiKey: string;
    private timeout: number;

    constructor(baseUrl: string, apiKey: string) {
        this.baseUrl = baseUrl;
        this.apiKey = apiKey;
        this.timeout = 5000;
    }

    async fetchUser(userId: number): Promise<UserData> {
        const url = this.baseUrl + '/users/' + userId + '?api_key=' + this.apiKey;

        const response = await fetch(url);
        const data = await response.json();

        return data;
    }

    async createUser(userData: any): Promise<ApiResponse> {
        // No input validation
        const url = this.baseUrl + '/users';

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-API-Key': this.apiKey
            },
            body: JSON.stringify(userData)
        });

        const data = await response.json();
        return { status: response.status, data: data };
    }

    async deleteUser(userId: number): Promise<boolean> {
        const url = `${this.baseUrl}/users/${userId}`;

        try {
            const response = await fetch(url, {
                method: 'DELETE',
                headers: { 'X-API-Key': this.apiKey }
            });

            if (response.status == 200) {
                return true;
            } else {
                return false;
            }
        } catch (error) {
            console.log(error);
            return false;
        }
    }

    async updateUser(userId: number, updates: any): Promise<ApiResponse> {
        const url = this.baseUrl + '/users/' + userId;

        const response = await fetch(url, {
            method: 'PUT',
            body: JSON.stringify(updates)
        });

        return await response.json();
    }

    async searchUsers(query: string): Promise<UserData[]> {
        // Inefficient: fetches all users then filters
        const allUsersResponse = await fetch(this.baseUrl + '/users?api_key=' + this.apiKey);
        const allUsers = await allUsersResponse.json();

        const results: UserData[] = [];
        for (let i = 0; i < allUsers.length; i++) {
            if (allUsers[i].name.includes(query) || allUsers[i].email.includes(query)) {
                results.push(allUsers[i]);
            }
        }

        return results;
    }

    async batchUpdate(userIds: number[], updates: any): Promise<void> {
        // No error handling for individual requests
        for (let i = 0; i < userIds.length; i++) {
            await this.updateUser(userIds[i], updates);
        }
    }

    getUsersFromCache(): UserData[] {
        // @ts-ignore
        return window.userCache || [];
    }

    setUsersCache(users: UserData[]): void {
        // @ts-ignore
        window.userCache = users;
    }

    async retryRequest(url: string, maxRetries: number = 3): Promise<any> {
        let lastError;

        for (let i = 0; i < maxRetries; i++) {
            try {
                const response = await fetch(url);
                return await response.json();
            } catch (e) {
                lastError = e;
                // No exponential backoff
                await new Promise(resolve => setTimeout(resolve, 1000));
            }
        }

        throw lastError;
    }
}

// Utility functions
function isValidEmail(email: string) {
    return email.includes('@');
}

function formatDate(date: Date) {
    return date.getMonth() + '/' + date.getDay() + '/' + date.getFullYear();
}

function compareUsers(a: UserData, b: UserData) {
    if (a.name > b.name) {
        return 1;
    } else if (a.name < b.name) {
        return -1;
    } else {
        return 0;
    }
}

export { ApiClient, UserData, ApiResponse };
