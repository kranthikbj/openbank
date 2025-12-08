import { useState, useEffect } from 'react';
import { graphqlRequest } from '../api/axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Send } from 'lucide-react';

interface Account {
    id: string;
    accountNumber: string;
    balance: number;
    accountType: string;
}

export default function TransferPage() {
    const navigate = useNavigate();
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [sourceAccount, setSourceAccount] = useState('');
    const [targetAccount, setTargetAccount] = useState('');
    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        graphqlRequest(`
            query {
                myAccounts {
                    id
                    accountNumber
                    balance
                    accountType
                }
            }
        `).then(data => {
            setAccounts(data.myAccounts);
            if (data.myAccounts.length > 0) {
                setSourceAccount(data.myAccounts[0].accountNumber);
            }
        }).catch(console.error);
    }, []);

    const handleTransfer = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');

        try {
            await graphqlRequest(`
                mutation Transfer($source: String!, $target: String!, $amount: Float!) {
                    transferFunds(sourceAccountNumber: $source, targetAccountNumber: $target, amount: $amount)
                }
            `, {
                source: sourceAccount,
                target: targetAccount,
                amount: parseFloat(amount)
            });
            setMessage('Transfer successful!');
            setTimeout(() => navigate('/dashboard'), 2000);
        } catch (err: any) {
            setError(err.message || 'Transfer failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-md mx-auto bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex items-center gap-3">
                        <h1 className="font-bold text-lg text-slate-900">Transfer Funds</h1>
                    </div>
                    {/* Rest of the form */}
                    <div className="p-6">
                        {message && <div className="mb-4 p-3 bg-emerald-50 text-emerald-600 rounded-lg text-sm font-medium">{message}</div>}
                        {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm font-medium">{error}</div>}

                        <form onSubmit={handleTransfer} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">From Account</label>
                                <select
                                    className="input h-10 bg-white"
                                    value={sourceAccount}
                                    onChange={(e) => setSourceAccount(e.target.value)}
                                >
                                    {accounts.map(acc => (
                                        <option key={acc.id} value={acc.accountNumber}>
                                            {acc.accountType} - {acc.accountNumber} (${acc.balance})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">To Account Number</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="Enter recipient account number"
                                    value={targetAccount}
                                    onChange={(e) => setTargetAccount(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Amount</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-slate-400">$</span>
                                    <input
                                        type="number"
                                        className="input pl-8"
                                        placeholder="0.00"
                                        min="0.01"
                                        step="0.01"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-full py-3"
                                disabled={loading}
                            >
                                {loading ? 'Processing...' : (
                                    <span className="flex items-center gap-2">
                                        Send Money <Send size={16} />
                                    </span>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
