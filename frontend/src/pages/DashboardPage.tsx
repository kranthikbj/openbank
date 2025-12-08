import { useEffect, useState } from 'react';
import { graphqlRequest } from '../api/axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Plus, CreditCard, DollarSign } from 'lucide-react';

interface Account {
    id: string; // GraphQL ID is string
    accountNumber: string;
    balance: number;
    accountType: string;
}

export default function DashboardPage() {
    const navigate = useNavigate();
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
            <Navbar />

            <main className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <h1 className="text-2xl font-bold text-slate-900">My Accounts</h1>
                    <button onClick={createAccount} className="btn btn-primary w-full md:w-auto flex items-center justify-center gap-2">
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
                            <div key={acc.id} className="card-indian-bank">
                                <div className="card-bg-icon">
                                    <DollarSign size={150} />
                                </div>
                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <p className="label">Account Number</p>
                                            <p className="font-mono text-lg opacity-90">{acc.accountNumber}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="label">Type</p>
                                            <p className="font-medium">{acc.accountType}</p>
                                        </div>
                                    </div>

                                    <div className="mb-6">
                                        <p className="label">Available Balance</p>
                                        <p className="value">${acc.balance.toFixed(2)}</p>
                                    </div>

                                    <div className="flex gap-3 mt-4">
                                        <button
                                            onClick={() => navigate('/transfer')}
                                            className="bg-white text-blue-700 px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-slate-100 transition-colors"
                                        >
                                            Transfer
                                        </button>
                                        <button
                                            onClick={() => navigate(`/account/${acc.accountNumber}`)}
                                            className="btn-passbook"
                                        >
                                            Passbook
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
