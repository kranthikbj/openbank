import axios from 'axios';

const api = axios.create({
    baseURL: '/api', // Relative path for Nginx proxying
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

    // Revised strategy: Use fetch for GraphQL to avoid baseURL confusion or relative path issues if baseURL is /api.
    // User token is needed though.

    const token = localStorage.getItem('token');
    const headers: any = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch('/graphql', {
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
