import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { graphqlRequest } from '../api/axios';
import { Plus, CreditCard, DollarSign } from 'lucide-react';

interface Account {
    id: string; // GraphQL ID is string
    accountNumber: string;
    balance: number;
    accountType: string;
}

export default function DashboardPage() {
    const { user, logout } = useAuth();
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchAccounts = async () => {
        try {
            const data = await graphqlRequest(`
                query {
                    myAccounts {
                        id
                        accountNumber
                        balance
                        accountType
                    }
                }
            `);
            setAccounts(data.myAccounts);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const createAccount = async () => {
        try {
            await graphqlRequest(`
                mutation CreateAccount($type: String!) {
                    createAccount(type: $type) {
                        id
                    }
                }
            `, { type: "SAVINGS" });
            fetchAccounts();
        } catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        fetchAccounts();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50">
            <nav className="bg-white border-b shadow-sm">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-xl text-slate-900">
                        <div className="h-8 w-8 rounded-lg bg-slate-900 flex items-center justify-center text-white">B</div>
                        <span>Banque</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-medium text-slate-600">Hello, {user?.username}</span>
                        <button onClick={logout} className="text-sm text-red-600 font-medium hover:text-red-700">Logout</button>
                    </div>
                </div>
            </nav>

            <main className="container mx-auto px-4 py-8">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-slate-900">My Accounts</h1>
                    <button onClick={createAccount} className="btn btn-primary flex items-center gap-2">
                        <Plus size={16} /> Open New Account
                    </button>
                </div>

                {loading ? (
                    <div>Loading...</div>
                ) : accounts.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
                        <CreditCard className="mx-auto h-12 w-12 text-slate-300 mb-3" />
                        <h3 className="text-lg font-medium text-slate-900">No accounts yet</h3>
                        <p className="text-slate-500 mb-6">Open your first bank account to get started.</p>
                        <button onClick={createAccount} className="btn btn-primary">Open Account</button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {accounts.map(acc => (
                            <div key={acc.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-shadow">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <DollarSign size={80} />
                                </div>
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{acc.accountType}</p>
                                        <p className="text-lg font-mono text-slate-700 mt-1">{acc.accountNumber}</p>
                                    </div>
                                    <div className="h-10 w-10 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600">
                                        <CreditCard size={20} />
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 mb-1">Available Balance</p>
                                    <h3 className="text-3xl font-bold text-slate-900">${acc.balance.toFixed(2)}</h3>
                                </div>
                                <div className="mt-6 pt-4 border-t border-slate-100 flex gap-2">
                                    <button onClick={() => window.location.href = '/transfer'} className="flex-1 btn btn-secondary text-xs">Transfer</button>
                                    <button className="flex-1 btn btn-outline text-xs">History</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
