import axios from 'axios'
import { setUsers, setLoading } from '../store/slices/userSlice'
import { AppDispatch } from '../store/reduxStore'

export const fetchUsers = async (dispatch: AppDispatch) => {
  dispatch(setLoading(true))
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users')
    dispatch(setUsers(response.data))
  } catch (error) {
    console.error('Error fetching users:', error)
  } finally {
    dispatch(setLoading(false))
  }
}
