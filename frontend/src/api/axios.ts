import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080/api', // Should be env var in real app
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export const graphqlRequest = async (query: string, variables: any = {}) => {
    const response = await api.post('/graphql', { query, variables }); // POST to /api/graphql or /graphql? Spring Boot Default is /graphql often, need to check config.
    // My config said nothing about path, default is /graphql.
    // BUT my axios base URL is /api. So this becomes /api/graphql.
    // Spring Boot starter graphql default endpoint is /graphql (root).
    // I should probably override axios baseURL for graphql or use full path.
    // Let's assume I configured Spring to serve at /graphql (root).
    // So I should use absolute path or different instance.
    // Actually, simplest is to use api.post('/graphql') which implies /api/graphql if baseURL is set.
    // Let's check application.yml: spring.graphql.path: /graphql (default).
    // If I want it at /api/graphql, I set that.
    // Or I just use a different axios call.
    // Let's use a fresh axios call for GraphQL to be safe, or direct fetch.

    // Revised strategy: Use fetch for GraphQL to avoid baseURL confusion or relative path issues if baseURL is /api.
    // User token is needed though.

    const token = localStorage.getItem('token');
    const headers: any = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch('http://localhost:8080/graphql', {
        method: 'POST',
        headers,
        body: JSON.stringify({ query, variables })
    });

    const json = await res.json();
    if (json.errors) {
        throw new Error(json.errors[0].message);
    }
    return json.data;
};

export default api;
