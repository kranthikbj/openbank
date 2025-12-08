import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { graphqlRequest } from '../api/axios';
import Navbar from '../components/Navbar';
import { Download, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';

interface Transaction {
    id: string;
    sourceAccountNumber: string;
    targetAccountNumber: string;
    amount: number;
    description: string;
    timestamp: string;
}

export default function AccountDetailsPage() {
    const { accountNumber } = useParams();
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchTransactions = async () => {
        setLoading(true);
        try {
            const data = await graphqlRequest(`
                query GetTransactions($acc: String!) {
                    transactions(accountNumber: $acc) {
                        id
                        sourceAccountNumber
                        targetAccountNumber
                        amount
                        description
                        timestamp
                    }
                }
            `, { acc: accountNumber });
            setTransactions(data.transactions);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (accountNumber) {
            fetchTransactions();
        }
    }, [accountNumber]);

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />

            <main className="container mx-auto px-4 py-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50/50">
                        <h2 className="font-semibold text-slate-800">Transaction History</h2>
                        <div className="flex w-full md:w-auto gap-2">
                            <button onClick={fetchTransactions} className="p-2 hover:bg-white rounded-lg border border-transparent hover:border-slate-200 transition-all">
                                <RefreshCw size={18} className={`text-slate-500 ${loading ? 'animate-spin' : ''}`} />
                            </button>
                            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50">
                                <Download size={16} /> Statement
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-500 font-medium">
                                <tr>
                                    <th className="px-6 py-3">Date</th>
                                    <th className="px-6 py-3">Description</th>
                                    <th className="px-6 py-3 text-right">Debit</th>
                                    <th className="px-6 py-3 text-right">Credit</th>
                                    <th className="px-6 py-3 text-right">Balance</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {loading && transactions.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="text-center py-8 text-slate-500">Updating Passbook...</td>
                                    </tr>
                                ) : transactions.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="text-center py-8 text-slate-500">No transactions found.</td>
                                    </tr>
                                ) : (
                                    transactions.map(tx => {
                                        const isCredit = tx.targetAccountNumber === accountNumber;
                                        return (
                                            <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors">
                                                <td className="px-6 py-4 font-mono text-slate-500">
                                                    {tx.timestamp ? format(new Date(tx.timestamp), 'dd/MM/yyyy HH:mm') : '-'}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="font-medium text-slate-900">{isCredit ? 'Received from' : 'Transfer to'} {isCredit ? tx.sourceAccountNumber : tx.targetAccountNumber}</div>
                                                    <div className="text-xs text-slate-400">Ref: {tx.id.substring(0, 8)}</div>
                                                </td>
                                                <td className="px-6 py-4 text-right font-medium text-red-600">
                                                    {!isCredit ? `-${tx.amount.toFixed(2)}` : '-'}
                                                </td>
                                                <td className="px-6 py-4 text-right font-medium text-emerald-600">
                                                    {isCredit ? `+${tx.amount.toFixed(2)}` : '-'}
                                                </td>
                                                <td className="px-6 py-4 text-right text-slate-400">
                                                    --
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}
