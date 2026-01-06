import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '../store/reduxStore'
import { fetchUsers } from '../services/userService'
import styles from './UserList.module.css'

const UserList = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { users, loading } = useSelector((state: RootState) => state.users)

  useEffect(() => {
    fetchUsers(dispatch)
  }, [dispatch])

  if (loading) {
    return <div className={styles.loading}>Loading users...</div>
  }

  return (
    <div className={styles.container}>
      <h2>Users</h2>
      <ul className={styles.list}>
        {users.map((user) => (
          <li key={user.id} className={styles.item}>
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default UserList
