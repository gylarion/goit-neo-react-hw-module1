import styles from './TransactionHistory.module.css';

const TransactionHistory = ({ items }) => { 
    return (
        <table className={styles.transactionTable}>
            <thead>
                <tr>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Currency</th>
                </tr>
            </thead>
            <tbody>
                {items.map(item => (
                    <tr key={item.id}>
                        <td className={styles.cell}>{item.type}</td>
                        <td className={styles.cell}>{item.amount}</td>
                        <td className={styles.cell}>{item.currency}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
export default TransactionHistory;