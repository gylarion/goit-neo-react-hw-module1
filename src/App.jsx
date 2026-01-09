import Profile from './components/Profile/Profile.jsx';
import userData from './userData.json'
import FriendList from './components/FriendList/FriendList.jsx'
import friends from './friends.json';
import styles from './App.module.css';
import transactions from './transactions.json';
import TransactionHistory from './components/TransactionHistory/TransactionHistory.jsx';

const App = () => {
  return (
    <>
      <div className={styles.centered}>
      <p>Task1</p>
      <Profile
        name={userData.username}
        tag={userData.tag}
        location={userData.location}
        image={userData.avatar}
        stats={userData.stats}
      />
      <p>Task2</p>
        <FriendList friends={friends} />
      <p>Task3</p>
        <TransactionHistory items={transactions} />
      </div>
    </>
  );
};

export default App;